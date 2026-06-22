import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import Toast from '../components/Toast.jsx';

const ToastContext = createContext(null);

let nextId = 1;

export function ToastProvider({ children }) {
 const [toasts, setToasts] = useState([]);
 const timers = useRef(new Map());

 const dismiss = useCallback((id) => {
 setToasts((cur) => cur.filter((t) => t.id !== id));
 const handle = timers.current.get(id);
 if (handle) {
 clearTimeout(handle);
 timers.current.delete(id);
 }
 }, []);

 const show = useCallback(
 (message, opts = {}) => {
 const id = nextId++;
 const tone = opts.tone ?? 'default';
 setToasts((cur) => [...cur, { id, message, tone }]);
 const handle = setTimeout(() => dismiss(id), opts.duration ?? 3500);
 timers.current.set(id, handle);
 return id;
 },
 [dismiss],
 );

 const value = useMemo(() => ({ show, dismiss }), [show, dismiss]);

 return (
 <ToastContext.Provider value={value}>
 {children}
 <Toast toasts={toasts} onDismiss={dismiss} />
 </ToastContext.Provider>
 );
}

export function useToast() {
 const ctx = useContext(ToastContext);
 if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
 return ctx;
}
