import React from "react";

const Statistics = ({ stats }) => {
    return (
        <section className="statistics">
            <ul className="stat-list">
                {stats.map((item) => (
                    <li key={item.id} className="item-stats">
                        <span className="label">{item.label}</span>
                        <span className="percentage">{item.percentage}%</span>
                    </li>
                ))}
            </ul>
        </section>
    )

};

export default Statistics;