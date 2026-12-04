(() => {
  const storeName = 'answers';
  let connection;

  function openDatabase() {
    if (!connection) {
      connection = new Promise(resolve => {
        const request = indexedDB.open('toefl-speaking-test-1', 1);
        request.onupgradeneeded = () => request.result.createObjectStore(storeName, { keyPath: 'number' });
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => resolve(null);
        request.onblocked = () => resolve(null);
      }).catch(() => null);
    }
    return connection;
  }

  async function load() {
    const database = await openDatabase();
    if (!database) return { available: false, entries: [] };
    return new Promise(resolve => {
      const request = database.transaction(storeName).objectStore(storeName).getAll();
      request.onsuccess = () => resolve({ available: true, entries: request.result });
      request.onerror = () => resolve({ available: false, entries: [] });
    }).catch(() => ({ available: false, entries: [] }));
  }

  async function write(number, audio) {
    const database = await openDatabase();
    if (!database) return false;
    return new Promise(resolve => {
      const transaction = database.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      transaction.oncomplete = () => resolve(true);
      transaction.onabort = () => resolve(false);
      if (audio) store.put({ number, audio });
      else store.delete(number);
    }).catch(() => false);
  }

  window.toeflSpeakingStorage = { load, write };
})();
