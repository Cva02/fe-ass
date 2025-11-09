import React from 'react';


export default function RightSidebar(){
    return (
    <aside className="right-sidebar">
        <div className="right-header">
          <div className="notebook">Notebook</div>
        </div>


        <div className="search">
          <input placeholder="Search" />
        </div>


        <div className="note-card">
          <div className="note-title">Summary</div>
          <div className="note-time">Nov 9, 11:05 PM</div>
          <div className="note-body">The project shows improvement in overall efficiency, with...</div>
        </div>


        <div className="right-footer">Additional notes...</div>
    </aside>
 );
}