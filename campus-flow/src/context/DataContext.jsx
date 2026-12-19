import {createContext, useContext, useEffect, useRef, useState} from "react";

const DataContext = createContext();



export function useData() {
  return useContext(DataContext);
}
