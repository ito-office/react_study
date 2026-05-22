// src/contexts/ThemeContextArea.jsx
import { createContext, useEffect, useState } from "react";

// createContextを作成
export const ThemeContext = createContext(null);

// コンポーネントを作成
export function ThemeContextArea({ children }) {
    const [theme, setTheme] = useState("light");

// セッタ関数の中で実行されている関数 state変数が代入 
    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

// 第一引数はレンダリングが起こった時、第二引数＝依存配列
// themaの値が現在の値から変わった時（再レンダー）にuseEffectが動く
// 今回はクリーンアップ関数はなし。ずっと動いていないといけないので。
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    return (
        <ThemeContext value={{ theme, toggleTheme }}>
        {children}
        </ThemeContext>
    );
}