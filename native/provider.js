window.resolverNativeAI=async function resolverNativeAI(instruction){
  if(typeof root==='undefined'||typeof root.ai!=='function')throw Error('Perchance root.ai unavailable; verify the Lists panel.');
  let collected='';
  const result=await root.ai({instruction,onChunk(data){if(typeof data?.fullTextSoFar==='string')collected=data.fullTextSoFar;else if(typeof data?.textChunk==='string')collected+=data.textChunk;}});
  if(result?.error)throw Error(String(result.error));
  const output=typeof result==='string'?result:typeof result?.generatedText==='string'?result.generatedText:typeof result?.text==='string'?result.text:collected;
  if(!output.trim())throw Error('Empty AI response');
  return output;
};
