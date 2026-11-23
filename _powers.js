const S = (over) => ({ slug:'x',name:'X',strength:50,mental:50,weapon:50,agility:50,experience:50,age:100,maxAge:100,vigor:'M',...over });
const rawScore = (c) => (c.strength+c.mental+c.weapon+c.agility+c.experience)/5;
const ageEffect = (age, maxAge, vigor) => {
  if (vigor==='I') return Math.min(1, 0.55 + 0.45*(age/maxAge));
  if (vigor==='M') return age <= 0.3*maxAge ? 1 : Math.max(0, 1 - (age - 0.3*maxAge)/(0.7*maxAge));
  if (vigor==='T') return age <= 0.55*maxAge ? 1 : Math.max(0, 1 - (age - 0.55*maxAge)/(0.45*maxAge));
  return 1;
};
const powerScore = (c) => Math.round(rawScore(c)*ageEffect(c.age,c.maxAge,c.vigor)*10)/10;
const roster = {
  glorfindel:{strength:82,mental:86,weapon:89,agility:87,experience:80,age:6500,max_age:4500,vigor:'I'},
  'witch-king-of-angmar':{strength:92,mental:95,weapon:100,agility:86,experience:100,age:4200,max_age:15000,vigor:'I'},
  'bandobras-took':{strength:70,mental:50,weapon:60,agility:70,experience:55,age:70,max_age:100,vigor:'M'},
  golfimbul:{strength:80,mental:40,weapon:75,agility:60,experience:50,age:100,max_age:100,vigor:'M'},
  glaurung:{strength:90,mental:70,weapon:95,agility:85,experience:90,age:500,max_age:500,vigor:'I'},
  smaug:{strength:92,mental:85,weapon:95,agility:85,experience:95,age:180,max_age:200,vigor:'I'},
  shelob:{strength:85,mental:65,weapon:90,agility:90,experience:80,age:5000,max_age:5000,vigor:'I'},
  gollum:{strength:55,mental:75,weapon:65,agility:80,experience:70,age:550,max_age:600,vigor:'M'},
};
const power = (key) => powerScore({...roster[key],slug:'x',name:'X'});
for (const [a,b] of [['glorfindel','witch-king-of-angmar'],['bandobras-took','golfimbul'],['glaurung','smaug'],['shelob','gollum']]) {
  console.log(a+': '+power(a)+', '+b+': '+power(b));
}
