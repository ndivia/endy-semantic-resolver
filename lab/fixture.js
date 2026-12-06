function fixture(){
  const id="subject_01";
  const fragments=[
    ["A young woman ","character.attributes.classification",id],
    ["with honey-blonde hair, darker roots and finely layered strands loosely gathered into a low ponytail. ","character.attributes.hair",id],
    ["She wears an ivory silk blouse with embroidered cuffs, ","outfit.attributes.description",id],
    ["standing ","pose",id],
    ["on a snowy mountain pass ","scene.environment.description",null],
    ["at sunset. ","scene.lighting.description",null],
    ["Franco-Belgian comic art, rich cel shading.","style.description",null]
  ];
  return {source:fragments.map(x=>x[0]).join(''),proposal:{subjects:[id],segments:fragments.map(([text,path,subjectId])=>({text,path,subjectId}))}};
}
