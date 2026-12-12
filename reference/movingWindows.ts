// Adapted from Giats' src/pages/components/home/Index.jsx (MIT, see LICENSE).
export type Tile = {index:number;x:number;y:number}
const equals=(a:Tile,b:Tile)=>a.x===b.x&&a.y===b.y;
export function performMoves(rectangles:Tile[],width:number,height:number,columns:number,rows:number){
  const validMoves:Tile[]=[];
  const directions=[[-width,0],[width,0],[0,-height],[0,height]];
  const indices=rectangles.map((_,i)=>i).sort(()=>Math.random()-.5);
  for(const index of indices){
    const rect=rectangles[index];
    const shuffled=[...directions].sort(()=>Math.random()-.5);
    for(const [dx,dy] of shuffled){
      const next={index,x:rect.x+dx,y:rect.y+dy};
      if(next.x>=0&&next.x<columns*width&&next.y>=0&&next.y<rows*height&&!rectangles.some(r=>equals(r,next))){
        Object.assign(rect,next);validMoves.push({...next});break;
      }
    }
    if(validMoves.length>=3)break;
  }
  return validMoves;
}
