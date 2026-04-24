const PlayerAPI = {
    players:[
        {number:1,name:"Virat Kohli",position:"A"},
        {number:2,name:"Rohit Sharma",position:"B"},
        {number:3,name:"Hardik Pandya",position:"C"},
        {number:4,name:"Jasprit Bumrah",position:"D"},
        {number:5,name:"Abishek Sharma",position:"E"}
    ],
    all:function(){return this.players},
    get:function(id){
        const isPlayer = p=> p.number === id
        return this.players.find(isPlayer)
    }
} 

export default PlayerAPI