function KeyboardInputManager() {
  this.events = {};
  this.listen();
}

KeyboardInputManager.prototype.on = function (event, callback) {
  if (!this.events[event]) {
    this.events[event] = [];
  }
  this.events[event].push(callback);
};

KeyboardInputManager.prototype.emit = function (event, data) {
  var callbacks = this.events[event];
  if (callbacks) {
    callbacks.forEach(function (callback) {
      callback(data);
    });
  }
};

KeyboardInputManager.prototype.listen = function () {
  var self = this;

  var keyMap = {
    ArrowUp: 0,
    ArrowRight: 1,
    ArrowDown: 2,
    ArrowLeft: 3,
    k: 0, K: 0,
    l: 1, L: 1,
    j: 2, J: 2,
    h: 3, H: 3,
    w: 0, W: 0,
    d: 1, D: 1,
    s: 2, S: 2,
    a: 3, A: 3
  };

  document.addEventListener("keydown", function (event) {
    var hasModifier = event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
    if (hasModifier) {
      return;
    }

    var mapped = keyMap[event.key];
    if (mapped !== undefined) {
      event.preventDefault();
      self.emit("move", mapped);
      return;
    }

    if (event.key === "r" || event.key === "R") {
      event.preventDefault();
      self.restart(event);
      return;
    }

    if (event.key === "z" || event.key === "Z") {
      event.preventDefault();
      self.undo(event);
    }
  });

  this.bindButtonPress(".retry-button", this.restart);
  this.bindButtonPress(".restart-button", this.restart);
  this.bindButtonPress(".undo-button", this.undo);
  this.bindButtonPress(".keep-playing-button", this.keepPlaying);

  var startX = 0;
  var startY = 0;
  var pointerActive = false;
  var gameContainer = document.getElementsByClassName("game-container")[0];

  gameContainer.addEventListener("pointerdown", function (event) {
    if (event.target.closest("button")) {
      return;
    }
    pointerActive = true;
    startX = event.clientX;
    startY = event.clientY;
  });

  gameContainer.addEventListener("pointerup", function (event) {
    if (!pointerActive) {
      return;
    }
    pointerActive = false;
    var dx = event.clientX - startX;
    var dy = event.clientY - startY;
    var absDx = Math.abs(dx);
    var absDy = Math.abs(dy);

    if (Math.max(absDx, absDy) > 18) {
      self.emit("move", absDx > absDy ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0));
    }
  });

  gameContainer.addEventListener("pointercancel", function () {
    pointerActive = false;
  });
};

KeyboardInputManager.prototype.restart = function (event) {
  event.preventDefault();
  this.emit("restart");
};

KeyboardInputManager.prototype.undo = function (event) {
  event.preventDefault();
  this.emit("undo");
};

KeyboardInputManager.prototype.keepPlaying = function (event) {
  event.preventDefault();
  this.emit("keepPlaying");
};

KeyboardInputManager.prototype.bindButtonPress = function (selector, fn) {
  var button = document.querySelector(selector);
  if (button) {
    button.addEventListener("click", fn.bind(this));
  }
};
