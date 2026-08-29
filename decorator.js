class Cafe {
  custo() { return 5; }
  descricao() { return ' Café'; }
}

class Leite {
  constructor(cafe) {
    this.cafe = cafe;
  }
  custo() { return this.cafe.custo() + 2; }
  descricao() { return this.cafe.descricao() + ' +  Leite'; }
}

class Chocolate {
  constructor(cafe) {
    this.cafe = cafe;
  }
  custo() { return this.cafe.custo() + 3; }
  descricao() { return this.cafe.descricao() + ' +  Chocolate'; }
}

class Canela {
  constructor(cafe) {
    this.cafe = cafe;
  }
  custo() { return this.cafe.custo() + 1.5; }
  descricao() { return this.cafe.descricao() + ' +  Canela'; }
}

class Chantilly {
  constructor(cafe) {
    this.cafe = cafe;
  }
  custo() { return this.cafe.custo() + 2.5; }
  descricao() { return this.cafe.descricao() + ' +  Chantilly'; }
}

module.exports = { Cafe, Leite, Chocolate, Canela, Chantilly };