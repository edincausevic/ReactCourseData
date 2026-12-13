import {
  createContext,
  useContext,
  useState,
} from "react";


const CountContext = createContext(undefined);


export const CountContextProvider = ({
  children,
}) => {
  const [count, setCount] = useState(0);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => c - 1);

  return (
    <CountContext.Provider value={{ count, setCount, increment, decrement }}>
      {children}
    </CountContext.Provider>
  );
};

export const useCountContext = () => {
  const context = useContext(CountContext);
  if (context === undefined) {
    throw new Error(
      "useCountContext must be used inside of CountContextProvider"
    );
  }
  return context;
};