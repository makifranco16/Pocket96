import AsyncStorage from '@react-native-async-storage/async-storage';
import { PocketData } from '@/types';
const KEY='@pocket96/data/v1';
export const defaultData = (): PocketData => ({ tasks:[], reminders:[], diary:[], pet:{name:'PIP',energy:80,happiness:70,level:1,experience:0,lastUpdatedAt:new Date().toISOString()}, settings:{sound:true,haptics:true,contrast:'normal',clock24:false}, streak:{count:0,lastCompletionDate:null}, battery:64 });
export async function loadData(): Promise<PocketData> { const raw=await AsyncStorage.getItem(KEY); if(!raw) return defaultData(); const saved=JSON.parse(raw) as Partial<PocketData>; return {...defaultData(),...saved,settings:{...defaultData().settings,...saved.settings},pet:{...defaultData().pet,...saved.pet}}; }
export const saveData=(data:PocketData)=>AsyncStorage.setItem(KEY,JSON.stringify(data));
export const clearData=()=>AsyncStorage.removeItem(KEY);
