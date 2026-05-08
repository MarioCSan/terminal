import { useState, useEffect, useRef } from 'react'
import { useAppContext } from '../context/AppContext'
import { useTheme } from '../context/ThemeContext'
import { terminalCommands, VIRTUAL_FS_ES, VIRTUAL_FS_EN } from '../data/terminalCommands'
import styles from './Terminal.module.css'

interface Command {
  input: string
  output: string[]
  displayOutput?: string[]
}

export function Terminal() {
  const [commands, setCommands] = useState<Command[]>([])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [currentPath, setCurrentPath] = useState<string[]>([])
  const inputRef = useRef<HTMLInputElement>(null)
  const outputRef = useRef<HTMLDivElement>(null)
  const { language, setLanguage } = useAppContext()
  const { theme, setTheme } = useTheme()
  const cmds = terminalCommands[language]
  const virtualFS = language === 'es' ? VIRTUAL_FS_ES : VIRTUAL_FS_EN
  const pathStr = currentPath.length ? currentPath.join('/') : '~'

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  useEffect(() => {
    if (commands.length > 0) {
      const lastCommand = commands[commands.length - 1]
      const displayOutput = lastCommand.displayOutput || []
      if (displayOutput.length < lastCommand.output.length) {
        const timeout = setTimeout(() => {
          const newCommands = [...commands]
          const lastCmd = newCommands[newCommands.length - 1]
          if (lastCmd.displayOutput === undefined) {
            lastCmd.displayOutput = []
          }
          lastCmd.displayOutput.push(lastCmd.output[lastCmd.displayOutput.length])
          setCommands([...newCommands])
        }, 50)
        return () => clearTimeout(timeout)
      }
    }
  }, [commands])

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight
    }
  }, [commands])

  const executeCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase()
    const args = trimmedCmd.split(' ')
    const baseCmd = args[0]

    if (baseCmd === 'clear' || baseCmd === 'reset') {
      setCommands([])
      setInput('')
      return
    }

    if (baseCmd === 'themes') {
      const themeArg = args[1]?.toLowerCase()
      let output: string[] = []

      if (!themeArg) {
        output = cmds.themes
      } else if (themeArg === '1' || themeArg === 'light') {
        setTheme('light')
        output = ['✨ Switched to light theme']
      } else if (themeArg === '2' || themeArg === 'dark') {
        setTheme('dark')
        output = ['✨ Switched to dark theme']
      } else if (themeArg === '3' || themeArg === 'synth') {
        setTheme('synth')
        output = ['✨ Switched to synthwave theme ✨']
      } else if (themeArg === '4' || themeArg === 'barbie') {
        setTheme('barbie')
        output = ['✨ Switched to Barbie mode 💖']
      } else if (themeArg === '5' || themeArg === 'obi') {
        setTheme('obi')
        output = ['✨ Switched to Obi-Wan theme ⚔️']
      } else if (themeArg === '6' || themeArg === 'matrix') {
        setTheme('matrix')
        output = ['Welcome to the Matrix']
      } else if (themeArg === '7' || themeArg === 'ubuntu') {
        setTheme('ubuntu')
        output = ['Welcome to Ubuntu']
      } else if (themeArg === '8' || themeArg === 'ubuntudark') {
        setTheme('ubuntudark')
        output = ['Welcome to Ubuntu Dark']
      } else if (themeArg === '9' || themeArg === 'spicy') {
        setTheme('spicy')
        output = ['Spicy Mode Activated']
      } else {
        output = ['✗ Unknown theme. Type "themes" for options']
      }

      const newCommand: Command = {
        input: cmd,
        output,
        displayOutput: [],
      }
      setCommands([...commands, newCommand])
      setHistory([...history, cmd])
      setHistoryIndex(-1)
      setInput('')
      return
    }

    if (baseCmd === 'languages') {
      const langArg = args[1]?.toLowerCase()
      let output: string[] = []

      if (!langArg) {
        output = cmds.languages
      } else if (langArg === 'es' || langArg === 'español') {
        setLanguage('es')
        output = ['Idioma cambiado a Español']
      } else if (langArg === 'en' || langArg === 'english') {
        setLanguage('en')
        output = ['Language changed to English']
      } else {
        output = language === 'es'
          ? ['✗ Idioma desconocido. Escribe "languages" para ver opciones']
          : ['✗ Unknown language. Type "languages" for options']
      }

      const newCommand: Command = {
        input: cmd,
        output,
        displayOutput: [],
      }
      setCommands([...commands, newCommand])
      setHistory([...history, cmd])
      setHistoryIndex(-1)
      setInput('')
      return
    }

    if (baseCmd === 'cd') {
      const target = args[1]
      let cdOutput: string[] = []

      if (!target || target === '~') {
        setCurrentPath([])
      } else if (target === '..') {
        if (currentPath.length > 0) {
          setCurrentPath(prev => prev.slice(0, -1))
        }
      } else {
        const currentDirKey = currentPath.join('/')
        const currentDir = virtualFS[currentDirKey]
        if (currentDir?.dirs.includes(target)) {
          setCurrentPath([...currentPath, target])
        } else {
          cdOutput = [language === 'es'
            ? `cd: ${target}: No such file or directory`
            : `cd: ${target}: No such file or directory`]
        }
      }

      const newCommand: Command = {
        input: cmd,
        output: cdOutput,
        displayOutput: [],
      }
      setCommands([...commands, newCommand])
      setHistory([...history, cmd])
      setHistoryIndex(-1)
      setInput('')
      return
    }

    if (baseCmd === 'pwd') {
      const output = ['/home/mario' + (currentPath.length ? '/' + currentPath.join('/') : '')]
      const newCommand: Command = {
        input: cmd,
        output,
        displayOutput: [],
      }
      setCommands([...commands, newCommand])
      setHistory([...history, cmd])
      setHistoryIndex(-1)
      setInput('')
      return
    }

    if (baseCmd === 'cat') {
      const filename = args[1]
      const currentDirKey = currentPath.join('/')
      const currentDir = virtualFS[currentDirKey]
      let output: string[] = []

      if (filename && currentDir && currentDir.files.includes(filename)) {
        output = (currentDir as any)[filename] || []
      } else {
        output = [language === 'es'
          ? `cat: ${filename}: No such file or directory`
          : `cat: ${filename}: No such file or directory`]
      }

      const newCommand: Command = {
        input: cmd,
        output,
        displayOutput: [],
      }
      setCommands([...commands, newCommand])
      setHistory([...history, cmd])
      setHistoryIndex(-1)
      setInput('')
      return
    }

    if (baseCmd === 'ls') {
      const currentDirKey = currentPath.join('/')
      const currentDir = virtualFS[currentDirKey]
      if (currentDir) {
        const entries = [
          `total ${(currentDir.dirs.length + currentDir.files.length) * 4}`,
          'drwxr-xr-x  2 mario mario  4096 May  8 18:45 .',
          currentPath.length > 0 ? 'drwxr-xr-x  3 mario mario  4096 May  8 18:00 ..' : '',
          ...currentDir.dirs.map(d => `drwxr-xr-x  2 mario mario  4096 May  8 18:45 ${d}`),
          ...currentDir.files.map(f => `-rw-r--r--  1 mario mario   256 May  8 18:45 ${f}`),
        ].filter(e => e)
        const newCommand: Command = {
          input: cmd,
          output: entries,
          displayOutput: [],
        }
        setCommands([...commands, newCommand])
        setHistory([...history, cmd])
        setHistoryIndex(-1)
        setInput('')
        return
      }
    }

    let output = (cmds as unknown as Record<string, string[]>)[baseCmd] || [
      `$ command not found: ${baseCmd}`,
      `> type "help" for available commands`,
    ]

    const newCommand: Command = {
      input: cmd,
      output: output,
      displayOutput: [],
    }

    setCommands([...commands, newCommand])
    setHistory([...history, cmd])
    setHistoryIndex(-1)
    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(input)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const newIndex = Math.min(historyIndex + 1, history.length - 1)
      setHistoryIndex(newIndex)
      setInput(history[history.length - 1 - newIndex] || '')
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const newIndex = Math.max(historyIndex - 1, -1)
      setHistoryIndex(newIndex)
      setInput(newIndex === -1 ? '' : history[history.length - 1 - newIndex])
    } else if (e.key === 'Tab') {
      e.preventDefault()
      handleAutocomplete()
    }
  }

  const handleAutocomplete = () => {
    const trimmedInput = input.trim().toLowerCase()
    const parts = trimmedInput.split(' ')
    const lastPart = parts[parts.length - 1]

    if (parts.length === 1) {
      // Autocomplete para comandos
      const availableCommands = Object.keys(cmds)
      const matches = availableCommands.filter(cmd => cmd.startsWith(lastPart))
      if (matches.length === 1) {
        setInput(matches[0])
      } else if (matches.length > 1) {
        // Buscar el prefijo común más largo
        let prefix = lastPart
        for (let i = lastPart.length; i < Math.max(...matches.map(m => m.length)); i++) {
          const char = matches[0][i]
          if (matches.every(m => m[i] === char)) {
            prefix += char
          } else {
            break
          }
        }
        setInput(prefix)
      }
    } else if (parts[0] === 'cd' && parts.length === 2) {
      // Autocomplete para directorios
      const currentDirKey = currentPath.join('/')
      const currentDir = virtualFS[currentDirKey]
      if (currentDir) {
        const allItems = [...currentDir.dirs]
        if (currentPath.length > 0) allItems.push('..')
        allItems.push('~')
        const matches = allItems.filter(item => item.startsWith(lastPart))
        if (matches.length === 1) {
          const beforeCd = input.substring(0, input.lastIndexOf(lastPart))
          setInput(beforeCd + matches[0])
        }
      }
    } else if (parts[0] === 'cat' && parts.length === 2) {
      // Autocomplete para archivos
      const currentDirKey = currentPath.join('/')
      const currentDir = virtualFS[currentDirKey]
      if (currentDir) {
        const matches = currentDir.files.filter(file => file.startsWith(lastPart))
        if (matches.length === 1) {
          const beforeFile = input.substring(0, input.lastIndexOf(lastPart))
          setInput(beforeFile + matches[0])
        }
      }
    }
  }

  return (
    <div className={styles.container} onClick={() => inputRef.current?.focus()}>
      <div className={styles.terminal} onClick={(e) => { e.stopPropagation(); inputRef.current?.focus() }}>
        <div className={styles.header}>
          <h3>mario@portfolio:{pathStr}$</h3>
          <div className={styles.indicators}>
            <div className={styles.indicator}>lang: {language}</div>
            <div className={styles.indicator}>theme: {theme}</div>
          </div>
        </div>

        <div className={styles.output} ref={outputRef}>
          <div className={styles.welcome}>
            <div>{language === 'es' ? 'Bienvenido a Terminal Portfolio de Mario' : "Welcome to Mario's Terminal Portfolio"}</div>
            <div>{language === 'es' ? 'Escribe "help" para ver los comandos disponibles' : 'Type "help" for available commands'}</div>
            <br />
          </div>

          {commands.map((cmd, idx) => (
            <div key={idx} className={styles.command}>
              <div className={styles.inputLine}>$ {cmd.input}</div>
              {(cmd.displayOutput || cmd.output).map((line, lineIdx) => (
                <div key={lineIdx} className={styles.line}>
                  {line}
                </div>
              ))}
            </div>
          ))}

          <div className={styles.inputLine}>
            <span className={styles.prompt}>$ </span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className={styles.input}
              spellCheck="false"
              autoComplete="off"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
