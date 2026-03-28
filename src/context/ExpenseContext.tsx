import {createContext, useReducer ,useEffect ,ReactNode } from "react";

export interface Expense {
    id: string;
    title: string;
    amount: number;
    category: string;
    type: "income" |"expense";
    date: string;
}

interface State {
    expenses:Expense[];
}

type Action =
| {type: "ADD_EXPENSE" ; payload:Expense}
| {type:"DELETE_EXPENSE"; payload:string};

interface ExpenseContextType {
    state: State;
    dispatch: React.Dispatch<Action>;
}

const loadFromStorage =(): State =>{
    try {
        const saved =localStorage.getItem("expenses");
        return saved ? JSON.parse(saved) : {expenses:[]};

    } catch {
        return {expenses: []};
    }
}

const reducer= (state: State,action: Action): State=>{
    switch (action.type) {
        case "ADD_EXPENSE":
            return {expenses: [...state.expenses,action.payload]};

        case "DELETE_EXPENSE":
            return {
                expenses:state.expenses.filter((exp) =>exp.id !== action.payload)
            }; 

            default:
                return state;
        }
};

export const ExpenseContext =createContext<ExpenseContextType | undefined> (
    undefined
);


export const ExpenseProvider =({children}: {children: ReactNode}) =>{
    const [state, dispatch] =useReducer(reducer, undefined, loadFromStorage);

    useEffect(() =>{
        localStorage.setItem("expenses" , JSON.stringify(state));

    },[state]);

    return (
        <ExpenseContext.Provider value={{state, dispatch}}>
            {children}
        </ExpenseContext.Provider>
    );
}



