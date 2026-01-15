class Node {
  value = null;
  nextNode = null;
  key = null;

  constructor(key, value) {
    this.key = key;
    this.value = value;
  }
}

class LinkedList {
  head = null;
  tail = null;

  append(key, value) {
    let newNode = new Node(key, value);
    if (this.head === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.nextNode = newNode;
      this.tail = newNode;
    }
  }

  prepend(value) {
    let newNode = new Node(value);
    if (this.head === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.nextNode = this.head;
      this.head = newNode;
    }
  }

  size() {
    let count = 0;
    let temp = this.head;
    while (temp !== null) {
      temp = temp.nextNode;
      count++;
    }
    return count;
  }

  getHead() {
    return this.head ?? undefined;
  }

  getTail() {
    return this.tail ?? undefined;
  }

  at(index) {
    let temp = this.head;
    let count = 0;
    while (temp != null) {
      if (count == index) {
        return temp.value;
      }
      count++;
      temp = temp.nextNode;
    }

    return undefined;
  }

  pop() {
    if (this.head === null) {
      return undefined;
    } else {
      let headValue = this.head.value;
      this.head = this.head.nextNode;
      return headValue;
    }
  }

  contains(value) {
    let temp = this.head;
    while (temp != null) {
      if (temp.value == value) {
        return true;
      }
      temp = temp.nextNode;
    }

    return false;
  }
}

class HashMap {
  table = [];
  capacity = 16;
  loadFactor = 0.75;

  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  set(key, value) {
    let hashIndex = this.hash(key);
    if (!this.table[hashIndex]) {
      this.table[hashIndex] = new LinkedList();
    } else {
      let temp = this.table[hashIndex].head;
      while (temp != null) {
        if (temp.key == key) {
          temp.value = value;
          return;
        }
        temp = temp.nextNode;
      }
    }
    this.table[hashIndex].append(key, value);
    if (this.length() > (this.loadFactor * this.capacity)) {
      this.capacity *= 2;
      let entries = this.entries();
      this.clear();
      for(let [key,value] of entries)
      {
        this.set(key,value);
      }
    }
  }

  get(key) {
    let hashIndex = this.hash(key);
    if (!this.table[hashIndex]) {
      return null;
    } else {
      let temp = this.table[hashIndex].head;
      while (temp != null) {
        if (temp.key == key) {
          return temp.value;
        }
        temp = temp.nextNode;
      }
      return null;
    }
  }

  has(key) {
    let hashIndex = this.hash(key);
    if (!this.table[hashIndex]) {
      return false;
    } else {
      let temp = this.table[hashIndex].head;
      while (temp != null) {
        if (temp.key == key) {
          return true;
        }
        temp = temp.nextNode;
      }
      return false;
    }
  }

  remove(key) {
    let hashIndex = this.hash(key);
    if (!this.table[hashIndex]) {
      return false;
    } else {
      let temp = this.table[hashIndex].head;
      let prev = null;
      if (temp.key == key) {
        this.table[hashIndex].head = temp.nextNode;
        if (!this.table[hashIndex].head) {
          this.table[hashIndex].tail = null;
        }
        return true;
      }

      while (temp != null) {
        if (temp.key == key) {
          prev.nextNode = temp.nextNode;
          return true;
        }
        prev = temp;
        temp = temp.nextNode;
      }
      return false;
    }
  }

  length() {
    let count = 0;
    for (let i = 0; i < this.capacity; i++) {
      if (this.table[i]) {
        count += this.table[i].size();
      }
    }
    return count;
  }

  clear() {
    this.table = [];
  }

  keys() {
    let keysList = [];
    for (let i = 0; i < this.capacity; i++) {
      if (this.table[i]) {
        let temp = this.table[i].head;
        while (temp != null) {
          keysList.push(temp.key);
          temp = temp.nextNode;
        }
      }
    }
    return keysList;
  }

  values() {
    let valueList = [];
    for (let i = 0; i < this.capacity; i++) {
      if (this.table[i]) {
        let temp = this.table[i].head;
        while (temp != null) {
          valueList.push(temp.value);
          temp = temp.nextNode;
        }
      }
    }
    return valueList;
  }

  entries() {
    let entriesList = [];
    for (let i = 0; i < this.capacity; i++) {
      if (this.table[i]) {
        let temp = this.table[i].head;
        while (temp != null) {
          entriesList.push([temp.key, temp.value]);
          temp = temp.nextNode;
        }
      }
    }
    return entriesList;
  }
}

const test = new HashMap();
test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");
test.set("elephant", "orange");
console.log(test.entries());
console.log(test);
test.set('moon', 'silver');
console.log(test.length());
console.log(test.capacity);
console.log(test);