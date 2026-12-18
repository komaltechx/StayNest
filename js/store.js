// Client-side State Engine for Komal Sharma's StayNest Campus Living
(function () {
  const DB_KEY = 'komal_staynest_db_v1';
  const SESSION_KEY = 'komal_staynest_session_v1';
  const COMPARE_KEY = 'komal_staynest_compare_v1';
  const THEME_KEY = 'komal_staynest_theme_v1';
  const SEED_VERSION = '2026_komal_v1';
  const WN_PREFIX = '__KOMAL_STAYNEST__:';

  let memoryDb = null;

  function clone(val) {
    return JSON.parse(JSON.stringify(val));
  }

  function readWindowName() {
    try {
      if (typeof window.name === 'string' && window.name.indexOf(WN_PREFIX) === 0) {
        return JSON.parse(window.name.slice(WN_PREFIX.length));
      }
    } catch (_) {}
    return {};
  }

  function writeWindowName(obj) {
    try {
      window.name = WN_PREFIX + JSON.stringify(obj);
    } catch (_) {}
  }

  function readStorage(key) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) return raw;
    } catch (_) {}
    try {
      const raw = window.sessionStorage.getItem(key);
      if (raw !== null) return raw;
    } catch (_) {}
    const wn = readWindowName();
    return Object.prototype.hasOwnProperty.call(wn, key) ? wn[key] : null;
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {}
    try {
      window.sessionStorage.setItem(key, value);
    } catch (_) {}
    const wn = readWindowName();
    wn[key] = value;
    writeWindowName(wn);
  }

  function removeStorage(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (_) {}
    try {
      window.sessionStorage.removeItem(key);
    } catch (_) {}
    const wn = readWindowName();
    delete wn[key];
    writeWindowName(wn);
  }

  function createSeedDb() {
    const seed = window.KOMAL_SEED_DATA || {
      users: [],
      amenities: [],
      properties: [],
      interested: [],
      inquiries: []
    };
    return {
      version: SEED_VERSION,
      users: clone(seed.users),
      amenities: clone(seed.amenities),
      properties: clone(seed.properties),
      interested: clone(seed.interested),
      inquiries: clone(seed.inquiries || [])
    };
  }

  function getDb() {
    if (memoryDb) return memoryDb;
    const raw = readStorage(DB_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.version === SEED_VERSION && Array.isArray(parsed.properties)) {
          memoryDb = parsed;
          return memoryDb;
        }
      } catch (_) {}
    }
    memoryDb = createSeedDb();
    saveDb(memoryDb);
    return memoryDb;
  }

  function saveDb(db) {
    memoryDb = db;
    writeStorage(DB_KEY, JSON.stringify(db));
  }

  function getSession() {
    const raw = readStorage(SESSION_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  function hydrateProperty(prop, db, currentUserId) {
    const owner = db.users.find((u) => u.id === prop.owner_id) || null;
    const amenities = (prop.amenityIds || [])
      .map((aid) => db.amenities.find((a) => a.id === aid))
      .filter(Boolean);

    const gallery = Array.isArray(prop.gallery) && prop.gallery.length
      ? clone(prop.gallery)
      : [{ image_url: prop.image || 'images/properties/property-01-main.jpg', caption: prop.name }];

    const isInterested = currentUserId
      ? db.interested.some((i) => i.user_id === currentUserId && i.property_id === prop.id)
      : false;

    return Object.assign(clone(prop), {
      owner_name: owner ? owner.name : 'Verified Host',
      owner_email: owner ? owner.email : '',
      owner_phone: owner ? owner.phone : '',
      amenities,
      gallery,
      is_interested: isInterested
    });
  }

  const StayNestStore = {
    init() {
      getDb();
      this.applyTheme(this.getTheme());
    },

    getTheme() {
      const saved = readStorage(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
      return 'light';
    },

    setTheme(mode) {
      const next = mode === 'dark' ? 'dark' : 'light';
      writeStorage(THEME_KEY, next);
      this.applyTheme(next);
      return next;
    },

    applyTheme(mode) {
      if (mode === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
    },

    getCurrentUser() {
      const session = getSession();
      if (!session || !session.user_id) return null;
      const db = getDb();
      const user = db.users.find((u) => u.id === session.user_id);
      return user ? clone(user) : null;
    },

    isLoggedIn() {
      return this.getCurrentUser() !== null;
    },

    isAdmin() {
      const u = this.getCurrentUser();
      return Boolean(u && u.role === 'admin');
    },

    login(email, password) {
      const cleanEmail = String(email || '').trim().toLowerCase();
      const pass = String(password || '');
      if (!cleanEmail || !pass) {
        return { success: false, message: 'Please enter both email address and password.' };
      }
      const db = getDb();
      const user = db.users.find((u) => u.email.toLowerCase() === cleanEmail && u.password === pass);
      if (!user) {
        return { success: false, message: 'Invalid email address or password.' };
      }
      writeStorage(SESSION_KEY, JSON.stringify({ user_id: user.id }));
      return { success: true, user: clone(user) };
    },

    signup(data) {
      const errors = [];
      const name = String(data.name || '').trim();
      const email = String(data.email || '').trim().toLowerCase();
      const phone = String(data.phone || '').trim();
      const password = String(data.password || '');

      if (name.length < 2) errors.push('Full name must be at least 2 characters.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email address.');
      if (!/^[0-9]{10}$/.test(phone)) errors.push('Phone number must be exactly 10 numeric digits.');
      if (password.length < 6) errors.push('Password must be at least 6 characters long.');

      const db = getDb();
      if (db.users.some((u) => u.email.toLowerCase() === email)) {
        errors.push('An account with this email already exists.');
      }
      if (errors.length) return { success: false, errors };

      const maxId = db.users.reduce((m, u) => Math.max(m, u.id), 0);
      const newUser = {
        id: maxId + 1,
        name,
        email,
        password,
        phone,
        role: 'user',
        created_at: new Date().toISOString()
      };
      db.users.push(newUser);
      saveDb(db);
      writeStorage(SESSION_KEY, JSON.stringify({ user_id: newUser.id }));
      return { success: true, user: clone(newUser) };
    },

    logout() {
      removeStorage(SESSION_KEY);
    },

    getAmenities() {
      return clone(getDb().amenities);
    },

    getProperties(filters = {}) {
      const db = getDb();
      const user = this.getCurrentUser();
      const uid = user ? user.id : null;

      let list = db.properties.slice();

      if (filters.status && filters.status !== 'all') {
        list = list.filter((p) => p.status === filters.status);
      }
      if (filters.city) {
        list = list.filter((p) => p.city.toLowerCase() === String(filters.city).toLowerCase());
      }
      if (filters.budget && Number(filters.budget) > 0) {
        list = list.filter((p) => Number(p.price) <= Number(filters.budget));
      }
      if (filters.gender) {
        list = list.filter((p) => p.gender.toLowerCase() === String(filters.gender).toLowerCase());
      }
      if (filters.amenityId && Number(filters.amenityId) > 0) {
        const aid = Number(filters.amenityId);
        list = list.filter((p) => Array.isArray(p.amenityIds) && p.amenityIds.includes(aid));
      }
      if (filters.ownerId) {
        list = list.filter((p) => p.owner_id === Number(filters.ownerId));
      }
      if (filters.search) {
        const q = String(filters.search).trim().toLowerCase();
        if (q) {
          list = list.filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.city.toLowerCase().includes(q) ||
              p.address.toLowerCase().includes(q)
          );
        }
      }

      const sort = filters.sort || 'rating_desc';
      if (sort === 'price_asc') {
        list.sort((a, b) => Number(a.price) - Number(b.price));
      } else if (sort === 'price_desc') {
        list.sort((a, b) => Number(b.price) - Number(a.price));
      } else if (sort === 'submitted_desc') {
        list.sort((a, b) => new Date(b.submitted_at || b.created_at) - new Date(a.submitted_at || a.created_at));
      } else {
        list.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0) || a.id - b.id);
      }

      if (filters.limit && Number(filters.limit) > 0) {
        list = list.slice(0, Number(filters.limit));
      }

      return list.map((p) => hydrateProperty(p, db, uid));
    },

    getPropertyById(id) {
      const db = getDb();
      const user = this.getCurrentUser();
      const prop = db.properties.find((p) => p.id === Number(id));
      return prop ? hydrateProperty(prop, db, user ? user.id : null) : null;
    },

    getCityCounts() {
      const db = getDb();
      const counts = {};
      db.properties.forEach((p) => {
        if (p.status === 'approved') {
          counts[p.city] = (counts[p.city] || 0) + 1;
        }
      });
      return counts;
    },

    getCityAnalytics() {
      const db = getDb();
      const meta = (window.KOMAL_SEED_DATA && window.KOMAL_SEED_DATA.citiesMeta) || [];
      return meta.map((cm) => {
        const props = db.properties.filter((p) => p.city === cm.name && p.status === 'approved');
        const prices = props.map((p) => Number(p.price));
        const count = props.length;
        const avgPrice = count ? Math.round(prices.reduce((a, b) => a + b, 0) / count) : 0;
        const minPrice = count ? Math.min(...prices) : 0;
        const maxPrice = count ? Math.max(...prices) : 0;
        return { city: cm.name, localities: cm.localities, image: cm.image, count, avgPrice, minPrice, maxPrice };
      });
    },

    getInterestedIds() {
      const user = this.getCurrentUser();
      if (!user) return [];
      return getDb().interested.filter((i) => i.user_id === user.id).map((i) => i.property_id);
    },

    toggleInterest(propertyId) {
      const user = this.getCurrentUser();
      if (!user) {
        return {
          success: false,
          require_login: true,
          message: 'Sign in with a student account to save stays to your shortlist.'
        };
      }
      const pid = Number(propertyId);
      const db = getDb();
      const idx = db.interested.findIndex((i) => i.user_id === user.id && i.property_id === pid);
      let interested = false;
      if (idx >= 0) {
        db.interested.splice(idx, 1);
      } else {
        db.interested.push({ user_id: user.id, property_id: pid, created_at: new Date().toISOString() });
        interested = true;
      }
      saveDb(db);
      return { success: true, interested };
    },

    getShortlistedProperties(userId) {
      const db = getDb();
      const uid = userId || (this.getCurrentUser() && this.getCurrentUser().id);
      if (!uid) return [];
      const ids = db.interested.filter((i) => i.user_id === uid).map((i) => i.property_id);
      return db.properties
        .filter((p) => ids.includes(p.id) && p.status === 'approved')
        .map((p) => hydrateProperty(p, db, uid));
    },

    getCompareIds() {
      const raw = readStorage(COMPARE_KEY);
      if (!raw) return [];
      try {
        const arr = JSON.parse(raw);
        return Array.isArray(arr) ? arr.map(Number) : [];
      } catch (_) {
        return [];
      }
    },

    toggleCompare(propertyId) {
      const pid = Number(propertyId);
      const ids = this.getCompareIds();
      const idx = ids.indexOf(pid);
      if (idx >= 0) {
        ids.splice(idx, 1);
        writeStorage(COMPARE_KEY, JSON.stringify(ids));
        return { success: true, added: false, ids };
      }
      if (ids.length >= 3) {
        return { success: false, message: 'You can compare up to 3 properties side-by-side.' };
      }
      ids.push(pid);
      writeStorage(COMPARE_KEY, JSON.stringify(ids));
      return { success: true, added: true, ids };
    },

    clearCompare() {
      writeStorage(COMPARE_KEY, JSON.stringify([]));
    },

    getComparedProperties() {
      const ids = this.getCompareIds();
      return ids.map((id) => this.getPropertyById(id)).filter(Boolean);
    },

    addProperty(data) {
      const user = this.getCurrentUser();
      if (!user) return { success: false, errors: ['Please sign in first to list an accommodation.'] };

      const errors = [];
      const name = String(data.name || '').trim();
      const city = String(data.city || '').trim();
      const address = String(data.address || '').trim();
      const price = Number(data.price);
      const gender = String(data.gender || '').trim();
      const description = String(data.description || '').trim();
      const image = String(data.image || '').trim() || 'images/properties/property-01-main.jpg';

      if (name.length < 3) errors.push('Property name must be at least 3 characters.');
      if (!city) errors.push('Please select a city.');
      if (address.length < 5) errors.push('Please provide a complete address or landmark.');
      if (!price || price <= 0) errors.push('Monthly rent must be a positive INR amount.');
      if (!['Male', 'Female', 'Unisex'].includes(gender)) errors.push('Select a valid accommodation type.');
      if (description.length < 10) errors.push('Description must be at least 10 characters.');

      if (errors.length) return { success: false, errors };

      const db = getDb();
      const maxId = db.properties.reduce((m, p) => Math.max(m, p.id), 0);
      const now = new Date().toISOString();
      const amenityIds = Array.isArray(data.amenityIds) ? data.amenityIds.map(Number) : [];

      const newProp = {
        id: maxId + 1,
        owner_id: user.id,
        name,
        city,
        address,
        price,
        gender,
        rating: null,
        description,
        image,
        status: 'pending',
        submitted_at: now,
        created_at: now,
        amenityIds,
        gallery: [{ image_url: image, caption: name + ' Preview' }]
      };
      db.properties.push(newProp);
      saveDb(db);
      return { success: true, property: hydrateProperty(newProp, db, user.id) };
    },

    updatePropertyStatus(propertyId, status) {
      if (!this.isAdmin()) return { success: false, error: 'admin_required' };
      if (!['pending', 'approved', 'rejected'].includes(status)) return { success: false, error: 'invalid_status' };
      const db = getDb();
      const prop = db.properties.find((p) => p.id === Number(propertyId));
      if (!prop) return { success: false, error: 'not_found' };
      prop.status = status;
      saveDb(db);
      return { success: true, property: clone(prop) };
    },

    bookVisit(data) {
      const db = getDb();
      const user = this.getCurrentUser();
      const visitorName = String(data.visitor_name || '').trim();
      const phone = String(data.phone || '').trim();
      const visitDate = String(data.visit_date || '').trim();
      const propertyId = Number(data.property_id);

      const errors = [];
      if (visitorName.length < 2) errors.push('Enter your full name.');
      if (!/^[0-9]{10}$/.test(phone)) errors.push('Enter a valid 10-digit mobile number.');
      if (!visitDate) errors.push('Choose a preferred campus visit date.');
      if (errors.length) return { success: false, errors };

      if (!Array.isArray(db.inquiries)) db.inquiries = [];
      const maxId = db.inquiries.reduce((m, i) => Math.max(m, i.id), 0);
      const record = {
        id: maxId + 1,
        property_id: propertyId,
        user_id: user ? user.id : null,
        visitor_name: visitorName,
        phone,
        visit_date: visitDate,
        created_at: new Date().toISOString()
      };
      db.inquiries.push(record);
      saveDb(db);
      return { success: true, inquiry: record };
    },

    getUserInquiries(userId) {
      const db = getDb();
      const list = (db.inquiries || []).filter((i) => i.user_id === Number(userId));
      return list.map((inq) => {
        const prop = db.properties.find((p) => p.id === inq.property_id);
        return Object.assign(clone(inq), { property_name: prop ? prop.name : 'PG Listing', city: prop ? prop.city : '' });
      });
    },

    getUsers() {
      const db = getDb();
      return db.users.map((u) => {
        const properties_count = db.properties.filter((p) => p.owner_id === u.id).length;
        const shortlist_count = db.interested.filter((i) => i.user_id === u.id).length;
        return Object.assign(clone(u), { properties_count, shortlist_count });
      });
    },

    deleteUser(targetUserId) {
      const current = this.getCurrentUser();
      if (!current || current.role !== 'admin') return { success: false, error: 'admin_required' };
      const tid = Number(targetUserId);
      if (tid === current.id) return { success: false, error: 'cannot_delete_self' };

      const db = getDb();
      const target = db.users.find((u) => u.id === tid);
      if (!target) return { success: false, error: 'user_not_found' };
      if (target.role === 'admin') return { success: false, error: 'cannot_delete_admin' };

      const ownedIds = db.properties.filter((p) => p.owner_id === tid).map((p) => p.id);
      db.properties = db.properties.filter((p) => p.owner_id !== tid);
      db.interested = db.interested.filter((i) => i.user_id !== tid && !ownedIds.includes(i.property_id));
      db.inquiries = (db.inquiries || []).filter((q) => q.user_id !== tid && !ownedIds.includes(q.property_id));
      db.users = db.users.filter((u) => u.id !== tid);
      saveDb(db);
      return { success: true, name: target.name };
    },

    getStats() {
      const db = getDb();
      return {
        totalUsers: db.users.length,
        totalStudents: db.users.filter((u) => u.role === 'user').length,
        totalAdmins: db.users.filter((u) => u.role === 'admin').length,
        totalProperties: db.properties.length,
        pendingCount: db.properties.filter((p) => p.status === 'pending').length,
        approvedCount: db.properties.filter((p) => p.status === 'approved').length,
        rejectedCount: db.properties.filter((p) => p.status === 'rejected').length,
        inquiryCount: (db.inquiries || []).length
      };
    }
  };

  window.StayNestStore = StayNestStore;
  StayNestStore.init();
})();
