function alienLanguage(str){
  //given a string 
  //Return string with lat letter of each word lowercase onlyl
  // this is jax => THIs Is JAx
  return str.replace(/\w+/g, w => w.slice(0,-1).toUpperCase() + w.slice(-1).toLowerCase());

  
}

console.log(alienLanguage('this is jax'))//THIs Is JAx`