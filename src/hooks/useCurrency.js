import { useEffect, useState } from "react";

function useCurrencyInfo(currency){
    const [data, setData] = useState({});  // MUST be {} not undefined
    
    useEffect(()=>{
        fetch(`https://api.exchangerate-api.com/v4/latest/${currency}`)
        .then(res=>res.json())
        .then(res=>setData(res.rates))  // MUST be res.rates not res.data
        .catch(err => {
            console.error("Currency fetch error:", err);
            setData({});
        });
    }, [currency]);
    
    return data;
}

export default useCurrencyInfo;