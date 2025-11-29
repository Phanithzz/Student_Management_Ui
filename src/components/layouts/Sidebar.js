import { List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import React, { useContext } from 'react'
import { LayoutContext } from '../../contexts/LayoutContext';
import { useNavigate } from 'react-router-dom';

const Sidebar = (props) => {
    const {itemList} = props;
    const {sidebarIndex,setSidebarIndex} = useContext(LayoutContext);
    const navigate = useNavigate();

    const handleClick = (item, key) => {
        setSidebarIndex(key);
        navigate(item?.path);
    }
    
  return (
    <div className='sidebar-container'>
        <List sx={{
            display: 'flex',
            flexDirection: 'column',
            background: 'black',
            color: 'white',
            }}> 
            {itemList && itemList.map((item, key) => (
            <ListItem key={key}>
                <ListItemButton onClick={() => handleClick(item, key)}>
                    <ListItemIcon>{item?.icon}</ListItemIcon>
                    <ListItemText primary={item?.name} />
                </ListItemButton>
            </ListItem>
        ))}

        </List>
    </div>
  )
}

export default Sidebar