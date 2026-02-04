import config from "./config";
import axios from "axios";
import { toast } from "react-toastify";

export async function getFoods(){

    const url = config.Base_URL + '/food'
    try {
        const res= await axios.get(url)
        return res.data
    } catch (error) {
        toast.error(error)
    }
}