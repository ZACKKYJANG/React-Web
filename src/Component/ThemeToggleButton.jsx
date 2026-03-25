import { useTheme } from "../Pages/contexts/ThemeContext"

function ThemeToggleButton() {
    const {theme, toggleTheme} = useTheme()
  return (
 
        <button onClick={toggleTheme} className="bg-gray-200 rounded-full py-1 px-2 "> 
        {theme === 'light' ? ' 🌚 Dark' : '🌞 Light'}

        </button>
    )
    
}

export default ThemeToggleButton