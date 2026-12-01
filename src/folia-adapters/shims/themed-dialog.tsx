import React from 'react'
const ThemedDialog: React.FC<{ children?: React.ReactNode; isOpen?: boolean }> = ({ children, isOpen = true }) => (isOpen ? React.createElement('div', null, children) : null)
export default ThemedDialog
