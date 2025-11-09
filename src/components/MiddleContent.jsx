import React from 'react';


export default function MiddleContent(){
    return (
        <main className="middle">
            <header className="middle-header">
                <div>
                    <h1 className="title">Project 1 <span className="pill">Tag 1</span></h1>
                    <p className="subtitle">Analyze performance and summarize major operational insights based on the data.</p>
                </div>
                <div className="time">11:05 PM</div>
            </header>

            <section className="content">
                <div className="summary-box">
                    <strong>Summary</strong>
                    <p className="summary-text">The project shows improvement in overall efficiency, with moderate declines in certain operational indicators. Key observations include stable growth in output, improved conversion cycle, and strong productivity metrics.</p>
                </div>


                <div className="highlights">
                    <h3>Key Highlights</h3>
                    <ul>
                      <li>Output per employee increased steadily over the past two quarters.</li>
                      <li>Conversion cycle improved from 25 to 18 days.</li>
                      <li>Customer retention rose by 12%.</li>
                      <li>Minor delays observed in project delivery timelines.</li>
                      <li>Efficiency per resource is trending upward year-over-year.</li>
                    </ul>
                </div>
            </section>


            <footer className="input-row">
              <input className="ask-input" placeholder="Ask questions..." />
              <select className="model-select">
                <option>GPT-4o (Latest)</option>
                <option>GPT-4</option>
              </select>
              <button className="send-btn">Send</button>
            </footer>
        </main>
    );
}