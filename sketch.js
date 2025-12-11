//sitema solar
let sol;
let mercurio;
let venus;
let terra;
let marte;
let jupiter;
let saturo;
let urano;
let netuno;
let espaço;



let buttonsol;
let buttonmercurio;
let buttonvenus;
let buttonterra;
let buttonmarte;
let buttonjupiter;
let buttonsaturno;
let buttonurano;
let buttonnetuno;
let somespaço;



let ang = [];

function preload(){
  sol = loadImage('sol.gif');
  mercurio = loadImage('mercurio.gif');
  venus = loadImage('venus.gif');
  terra = loadImage('terra.gif');
  marte = loadImage('marte.gif');
  jupiter = loadImage('jupiter.gif');
  saturno = loadImage('saturno.gif');
  urano = loadImage('urano.gif');
  netuno = loadImage('netuno.gif');
  somespaço = loadSound("somespaço.mp3");

  
}

function setup() {
 createCanvas(windowWidth, windowHeight);
  
    for (let i = 0; i <= 10; i ++){
    ang[i] = 0;
  }
  
   
  // sol
  buttonsol = createImg('sol.gif', '');
  buttonsol.position(0, height);
  buttonsol.size(140, 140); 
  buttonsol.style('border', 'none'); 
  buttonsol.style('outline', 'none');
  buttonsol.style('padding', '0'); 
  
  
  // mercurio
  buttonmercurio = createImg('mercurio.gif', '');
  buttonmercurio.position(150, height+40);
  buttonmercurio.size(57, 57); 
  buttonmercurio.style('border', 'none'); 
  buttonmercurio.style('outline', 'none');
  buttonmercurio.style('padding', '0'); 
  
  
  // venus
  buttonvenus= createImg('venus.gif', '');
  buttonvenus.position(230, height+40);// + 40 altura do sol
  buttonvenus.size(60, 60); 
  buttonvenus.style('border', 'none'); 
  buttonvenus.style('outline', 'none');
  buttonvenus.style('padding', '0'); 
  
  
  // terra
  buttonterra = createImg('terra.gif', '');
  buttonterra.position(310, height+40);
  buttonterra.size(80, 60); 
  buttonterra.style('border', 'none'); 
  buttonterra.style('outline', 'none'); 
  buttonterra.style('padding', '0');
  
  
  // marte
  buttonmarte = createImg('marte.gif', '');
  buttonmarte.position(410, height+40);
  buttonmarte.size(58, 58); 
  buttonmarte.style('border', 'none'); 
  buttonmarte.style('outline', 'none');
  buttonmarte.style('padding', '0');
  
  // jupiter
  buttonjupiter = createImg('jupiter.gif', '');
  buttonjupiter.position(520, height+40);
  buttonjupiter.size(71, 71);
  buttonjupiter.style('border', 'none'); 
  buttonjupiter.style('outline', 'none'); 
  buttonjupiter.style('padding', '0'); 
  
  
  // saturno
  buttonsaturno = createImg('saturno.gif', '');
  buttonsaturno.position(640, height+40);
  buttonsaturno.size(90, 74); 
  buttonsaturno.style('border', 'none'); 
  buttonsaturno.style('outline', 'none');
  buttonsaturno.style('padding', '0'); 
  
  
  // URANO
  buttonurano = createImg('urano.gif', '');
  buttonurano.position(770, height+40);
  buttonurano.size(44, 44); 
  buttonurano.style('border', 'none');
  buttonurano.style('outline', 'none');
  buttonurano.style('padding', '0'); 
  
  
  // NETUNO
  buttonnetuno = createImg('netuno.gif', '');
  buttonnetuno.position(880, height+40);
  buttonnetuno.size(63, 63); // tamanho botao
  buttonnetuno.style('border', 'none'); // remove borda
  buttonnetuno.style('outline', 'none'); // remove contorno
  buttonnetuno.style('padding', '0'); // remove preenchimento interno

  somespaço.play();
}

function draw() {
  background(0);
  

  //estrelas | cont é o num estrelas
  for (let cont=1; cont <= 1; cont++){
    //cor
    stroke(random(255), 255, 255);
    //tamanho
    strokeWeight(random(4));
    //lugares onde ira aparecer
    point(random(width), random(height));
  }

 

  
  translate(width / 2, height / 2);

  //sol
  imageMode(CENTER);
  image(sol, 0, 0, 140, 140); 
  
  //mercurio
  let x = 50 * cos(ang[0]);
  let y = 50 * sin(ang[0]);
  
  noFill()
  stroke(255, 255, 255);
  strokeWeight(0.2);
  circle(0, 0, 100);
  image(mercurio, x, y, 7, 7);

  ang[0] -= 0.00479;
  
  //venus
  let a = 70 * cos(ang[1]);
  let b = 70 * sin(ang[1]);

  noFill()
  stroke(255, 255, 255);
  strokeWeight(0.2);
  circle(0, 0, 140);
  image(venus, a, b, 10, 10);

  ang[1] -= 0.0035;
  
  //terra
  let c = 100 * cos(ang[2]);
  let d = 100 * sin(ang[2]);

  noFill()
  stroke(255, 255, 255);
  strokeWeight(0.2);
  circle(0, 0, 200);
  image(terra, c, d, 20, 10);

  ang[2] -= 0.00298;
  
  //marte
  let e = 130 * cos(ang[3]);
  let f = 130 * sin(ang[3]);

  noFill()
  stroke(255, 255, 255);
  strokeWeight(0.2);
  circle(0, 0, 260);
  image(marte, e, f, 8, 8);

  ang[3] -= 0.00241;
  
  //jupiter
  let g = 180 * cos(ang[4]);
  let h = 180 * sin(ang[4]);

  noFill()
  stroke(255, 255, 255);
  strokeWeight(0.2);
  circle(0, 0, 360);
  image(jupiter, g, h, 21, 21);

  ang[4] -=  0.00131;
  
  //saturno
  let i = 220 * cos(ang[5]);
  let j = 220 * sin(ang[5]);

  noFill()
  stroke(255, 255, 255);
  strokeWeight(0.2);
  circle(0, 0, 440);
  image(saturno, i, j, 28, 20);

  
  ang[5] -=  0.00096;

  //urano
  let k = 260 * cos(ang[6]);
  let l = 260 * sin(ang[6]);

  noFill()
  stroke(255, 255, 255);
  strokeWeight(0.2);
  circle(0, 0, 520);
  image(urano, k, l, 14, 14);

  ang[6] -= 0.00068;
  
  //netuno
  let m = 290 * cos(ang[7]);
  let n = 290 * sin(ang[7]);

  noFill()
  stroke(255, 255, 255);
  strokeWeight(0.2);
  circle(0, 0, 580);
  image(netuno, m, n, 13, 13);
  
  ang[7] -= 0.00054;
 
  buttonsol.mousePressed(solinfo);

  buttonmercurio.mousePressed(mercurioinfo);

  buttonvenus.mousePressed(venusinfo);

  buttonterra.mousePressed(terrainfo);

  buttonmarte.mousePressed(marteinfo);

  buttonjupiter.mousePressed(jupiterinfo);

  buttonsaturno.mousePressed(saturnoinfo);

  buttonurano.mousePressed(uranoinfo);  

  buttonnetuno.mousePressed(netunoinfo);
  
  
  function solinfo() {
  alert('SOL:  "O Sol é a estrela mais próxima da Terra, dista aproximadamente 150 milhões de quilômetros de nós, e é responsável por manter todo o Sistema Solar em sua interação gravitacional: oito planetas e os demais corpos celestes que o compõem, como planetas anões, asteroides e cometas."  https://brasilescola.uol.com.br/fisica/sol.htm'); 
}
  
  function mercurioinfo() {
  alert('MERCURIO:  "Mercúrio é considerado o menor planeta do Sistema Solar desde o rebaixamento de Plutão a planeta anão. A proximidade de Mercúrio com o Sol (é o planeta mais próximo dessa estrela) torna o desenvolvimento da vida nesse planeta bastante difícil, pois há altas e baixas temperaturas, instabilidades climáticas, atmosfera fraca e uma superfície escura, talvez devido à presença de grafite ou mesmo pelas altas temperaturas, que “carbonizam” as paisagens."   https://brasilescola.uol.com.br/geografia/mercurio-1.htm'); 
}
  
  function venusinfo() {
  alert('VENUS:  "Vênus é um planeta que compõe o sistema solar. Está situado no sistema solar no segundo lugar entre os planetas a partir do sol. O nome do planeta em questão é proveniente da deusa romana Vênus. O planeta Vênus possui grande semelhança com a Terra, ambos são do tipo terrestre, além disso, são semelhantes quanto ao tamanho, massa e composição."       https://brasilescola.uol.com.br/geografia/planeta-venus.htm'); 
}
  
  function terrainfo() {
  alert('TERRA:  "O Planeta Terra é um dos planetas que fazem parte do Sistema Solar e é o terceiro planeta mais próximo do Sol. A sua formação ocorreu há bilhões de anos, assim como a existência de vida aqui . Algumas teorias explicam sua origem, como a teoria da nebulosa solar.A Terra é considerada um planeta telúrico e possui sua estrutura interna dividida em: crosta terrestre, manto e núcleo. Além da estrutura interna, há também a externa que corresponde à litosfera, hidrosfera, biosfera e atmosfera, que são o que oferece as condições favoráveis para a existência de vida aqui" https://brasilescola.uol.com.br/geografia/o-planeta-terra.htm');
}
  
  function marteinfo() {
  alert('MARTE:   "Marte é o quarto planeta segundo à distância do Sol." "A observação da sua superfície levou alguns cientistas a considerarem possível existência de formas de vida no planeta. Sua superfície é caracterizada pela presença de crateras e poeira, composta por magnetite, que confere ao solo marciano uma cor avermelhada."        https://brasilescola.uol.com.br/geografia/sistema-solar.htm'); 
}
  
  function jupiterinfo() {
  alert('JUPITER:    "Júpiter é o maior planeta do Sistema Solar, estando situado entre Marte e Saturno. Seu tamanho rende-lhe vários satélites naturais orbitando ao seu redor, cerca de 70. Durante a noite, esse planeta pode ser visto a olho nu, sendo a segunda estrela mais brilhante, atrás apenas de Vênus, o segundo planeta na ordem usando-se o Sol como referência." https://brasilescola.uol.com.br/geografia/jupiter.htm'); 
}
  
  function saturnoinfo() {
  alert('SATURNO: "Saturno é o sexto planeta a partir do Sol e é o segundo maior planeta do Sistema Solar, ficando atrás apenas de Júpiter. Suas dimensões são 9 vezes maiores que as da Terra. Devido à sua composição, é conhecido também como gigante gasoso e destaca-se pela beleza do sistema de anéis que o circunda, os quais são formados a partir de fragmentos de rocha e gelo."  https://brasilescola.uol.com.br/geografia/saturno.htm'); 
}
  
  function uranoinfo() {
  alert('URANO:   "O planeta Urano é o terceiro maior do Sistema Solar e está posicionado na sétima órbita a partir do Sol. Formado principalmente por gases e fluidos, Urano não possui uma superfície sólida como a Terra. Sua estrutura é composta, ainda, por sistemas de anéis que orbitam ao seu redor, os quais são menos brilhantes do que os de outros planetas, como Saturno. Ao todo, Urano possui 27 luas conhecidas. Apenas uma sonda espacial visitou o planeta, sendo a maior parte das descobertas ao seu respeito feita com o auxílio de telescópios." https://brasilescola.uol.com.br/geografia/urano-2.htm'); 
}
  
  function netunoinfo() {
  alert('NETUNO:   "Netuno é um planeta pertencente ao Sistema Solar. Trata-se do oitavo mais distante do Sol, o que confere a ele temperaturas muito baixas, em torno de -200 °C. O planeta Netuno é classificado como um gigante de gelo em função de sua composição, que é feita por gases como hélio, metano, hidrogênio e amônia, e da ausência de uma superfície sólida. Netuno foi descoberto em 1846 e, desde então, foi muito estudado por astrônomos de todo o mundo. Apesar disso, é ainda um planeta pouco explorado."  https://brasilescola.uol.com.br/geografia/netuno-2.htm'); 
}
  


}