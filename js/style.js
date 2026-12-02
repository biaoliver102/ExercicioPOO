class Funcionario {
  #salario;

  constructor(nome, cargo, salario) {
    this.nome = nome;
    this.cargo = cargo;
    this.#salario = salario > 0 ? salario : 0;
  }

  apresentar() {
    return `Olá, eu sou ${this.nome} e trabalho como ${this.cargo}.`;
  }

  calcularBonus() {
    return this.#salario * 0.1;
  }

  verSalario() {
    return this.#salario;
  }

  aumentarSalario(valor) {
    if (typeof valor === 'number' && valor > 0) {
      this.#salario += valor;
      console.log(`Salário de ${this.nome} atualizado com sucesso.`);
    } else {
      console.log('O valor do aumento deve ser maior que zero.');
    }
  }
}

class Desenvolvedor extends Funcionario {
  constructor(nome, cargo, salario, linguagem) {
    super(nome, cargo, salario);
    this.linguagem = linguagem;
  }

  apresentar() {
    return `${super.apresentar()} Minha especialidade é ${this.linguagem}.`;
  }

  calcularBonus() {
    return this.verSalario() * 0.15;
  }
}

class Designer extends Funcionario {
  constructor(nome, cargo, salario, ferramenta) {
    super(nome, cargo, salario);
    this.ferramenta = ferramenta;
  }

  apresentar() {
    return `${super.apresentar()} Minha ferramenta principal é o ${this.ferramenta}.`;
  }

  calcularBonus() {
    return this.verSalario() * 0.2;
  }
}

const dev = new Desenvolvedor(
  'Pedro',
  'Desenvolvedor Front-end',
  3000,
  'JavaScript',
);

const designer = new Designer('Bianca', 'UI/UX Designer', 2500, 'Figma');

for (const funcionario of [dev, designer]) {
  console.log(funcionario.apresentar());
  console.log(`Salário atual: R$ ${funcionario.verSalario().toFixed(2)}`);
  console.log(`Bônus calculado: R$ ${funcionario.calcularBonus().toFixed(2)}`);
  console.log('__________________________________________');
}
