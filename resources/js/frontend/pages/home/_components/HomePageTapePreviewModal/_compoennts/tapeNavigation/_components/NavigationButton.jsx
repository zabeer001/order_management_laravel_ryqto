import React from 'react';

export default function NavigationButton({ children, onClick }) {
    return (
        <button
            type="button"
            className="btn btn-sm join-item rounded-full border-0 bg-base-content px-4 text-base-100 hover:bg-base-content/90"
            onClick={onClick}
        >
            {children}
        </button>
    );
}
