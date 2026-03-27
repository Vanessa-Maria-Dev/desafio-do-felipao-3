class Heroi {
  nome;
  idade;
  tipo;
  
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }
  
  atacar(){
    let ataque;
   if(this.tipo === "Mago"){
     ataque = 'Magia'
    } else if(this.tipo === "Guerreiro"){
     ataque = 'Espada'
    } else if(this.tipo === "Monge"){
     ataque = 'Marciais'
    } else {
    (this.tipo === "Ninja")
     ataque = 'Shuriken'
    }
    
     console.log(`O ${this.tipo} atacou usando ${ataque}`);
  }
}

let luiz = new Heroi('luiz', 30, 'Ninja');
luiz.atacar()