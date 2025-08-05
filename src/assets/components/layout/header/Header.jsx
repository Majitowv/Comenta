import React from 'react';
import './Header.scss';
import { Link } from 'react-router-dom';  
import { useSelector } from 'react-redux';

const Header = () => {
    const points = useSelector(state => state.points);
    return (
        <div id='header'>
            <div className="container">
                <div className="header">
                    <h1>Header</h1>
                    <div className="header-nav">
                    <Link to={"/admin"}><a>admin</a></Link>
                    <Link to={"/"}><a>task</a></Link>
                    <Link to={"/done"}>done</Link>
                    <h3>Баллы:{points}</h3>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;