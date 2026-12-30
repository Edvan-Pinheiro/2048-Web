window.fakeStorage = {
  _data: {},

  setItem: function (id, val) {
    return this._data[id] = String(val);
  },

  getItem: function (id) {
    return this._data.hasOwnProperty(id) ? this._data[id] : undefined;
  },

  removeItem: function (id) {
    return delete this._data[id];
  },

  clear: function () {
    return this._data = {};
  }
};

function LocalStorageManager() {
  this.bestScoreKey = "bestScore";
  this.gameStateKey = "gameState";

  var supported = this.localStorageSupported();
  this.storage = supported ? window.localStorage : window.fakeStorage;
}

LocalStorageManager.prototype.localStorageSupported = function () {
  var testKey = "test";
  try {
    var storage = window.localStorage;
    storage.setItem(testKey, "1");
    storage.removeItem(testKey);
    return true;
  } catch (error) {
    return false;
  }
};

LocalStorageManager.prototype.getBestScore = function () {
  var raw = Number(this.storage.getItem(this.bestScoreKey) || 0);
  return Number.isFinite(raw) ? raw : 0;
};

LocalStorageManager.prototype.setBestScore = function (score) {
  this.storage.setItem(this.bestScoreKey, String(score));
};

LocalStorageManager.prototype.getGameState = function () {
  var stateJSON = this.storage.getItem(this.gameStateKey);
  if (!stateJSON) {
    return null;
  }
  try {
    var parsed = JSON.parse(stateJSON);
    if (!parsed || !parsed.grid || !Array.isArray(parsed.grid.cells)) {
      return null;
    }
    return parsed;
  } catch (err) {
    this.clearGameState();
    return null;
  }
};

LocalStorageManager.prototype.setGameState = function (gameState) {
  try {
    this.storage.setItem(this.gameStateKey, JSON.stringify(gameState));
  } catch (err) {
    // noop
  }
};

LocalStorageManager.prototype.clearGameState = function () {
  this.storage.removeItem(this.gameStateKey);
};
