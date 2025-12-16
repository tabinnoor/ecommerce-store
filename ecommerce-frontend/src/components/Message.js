// src/components/Message.js

import React from 'react';

const Message = ({ variant = 'info', children }) => {
    // variant can be 'danger', 'warning', 'info', or 'success'
    const style = {
        padding: '10px',
        margin: '10px 0',
        borderRadius: '5px',
        border: `1px solid ${variant === 'danger' ? '#f5c6cb' : '#bee5eb'}`,
        backgroundColor: variant === 'danger' ? '#f8d7da' : '#d1ecf1',
        color: variant === 'danger' ? '#721c24' : '#0c5460',
    };

    return (
        <div style={style}>
            {children}
        </div>
    );
};

export default Message;