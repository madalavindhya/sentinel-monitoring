import {useEffect,useState} from "react";

import {getHistory} from "../api/history";

import type {History} from "../types/history";

export default function useHistory(){

    const [history,setHistory]=useState<History>();

    async function load(){

        try{

            const data=await getHistory();

            setHistory(data);

        }catch(err){

            console.log(err);

        }

    }

    useEffect(()=>{

        load();

        const timer=setInterval(load,1000);

        return ()=>clearInterval(timer);

    },[]);

    return history;

}