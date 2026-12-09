export function createPlayer(nick, sign){
    const getNick= () => nick;
    const getSign = () => sign;
    return {getNick, getSign}
} 