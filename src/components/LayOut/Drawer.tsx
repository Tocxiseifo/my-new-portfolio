import * as React from 'react';
import { styled } from '@mui/material/styles';
import { Drawer, AppBar as MuiAppBar, Toolbar, Typography, IconButton, List, ListItem, ListItemButton, ListItemText, CssBaseline } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { motion, useScroll } from "motion/react"

const drawerWidth = 280;

const AppBar = styled(MuiAppBar)(() => ({
    background: 'white',
    boxShadow: '0px 2px 10px rgba(0,0,0,0.1)',
    borderBottom: '1px solid #e0e0e0',
}));

const DrawerHeader = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(0, 2),
    ...theme.mixins.toolbar,
    justifyContent: 'space-between',
    background: 'white',
    borderBottom: '1px solid #f0f0f0',
}));

const navItems = [
    { name: 'Home', id: '#home' },
    { name: 'Projects', id: '#Projects' },
    { name: 'Skills', id: '#skills' },
    { name: 'About', id: '#About' },
    { name: 'Contact', id: '#Contact' },
];

export default function DrawerS() {
    const [open, setOpen] = React.useState(false);
    const { scrollYProgress } = useScroll()

    const handleDrawerOpen = () => setOpen(true);
    const handleDrawerClose = () => setOpen(false);

    const handleNavClick = (id: string) => {
        handleDrawerClose();
        const element = document.querySelector(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="flex w-fit">
            <CssBaseline />
            <AppBar position="fixed">
                <Toolbar sx={{ justifyContent: 'space-between' }}>
                    <Typography variant="h6" noWrap component="div" className="font-seif tracking-widest text-black">
                        SEIF <span className="text-gray-500">AHMAD</span>
                    </Typography>

                    <IconButton
                        sx={{ color: 'black', display: open ? 'none' : 'flex' }}
                        aria-label="Open navigation drawer"
                        edge="end"
                        onClick={handleDrawerOpen}
                    >
                        <MenuIcon />
                    </IconButton>
                </Toolbar>
                <motion.span style={{ scaleX: scrollYProgress, originX: 0 }} className="relative top-0.5 w-full border-2 border-black"></motion.span>
            </AppBar>

            <Drawer
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': {
                        width: drawerWidth,
                        backgroundColor: '#0a0a0a',
                        color: 'white',
                    },
                }}
                variant="temporary"
                anchor="right"
                open={open}
                onClose={handleDrawerClose}
            >
                <DrawerHeader>
                    <Typography className="font-seif text-sm text-black opacity-70">Seif Ahmad</Typography>
                    <IconButton onClick={handleDrawerClose} aria-label="Close navigation drawer" sx={{ color: 'black' }}>
                        <CloseIcon />
                    </IconButton>
                </DrawerHeader>

                <List sx={{ mt: 4 }}>
                    {navItems.map((item) => (
                        <ListItem key={item.name} disablePadding>
                            <ListItemButton onClick={() => handleNavClick(item.id)} sx={{ py: 2 }}>
                                <ListItemText
                                    primary={item.name}
                                    slotProps={{
                                        primary: {
                                            fontSize: '1.2rem',
                                            fontWeight: 'bold',
                                            className: 'font-seif hover:text-gray-400 transition-colors uppercase tracking-widest',
                                        },
                                    }}
                                />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>
            </Drawer>
        </div>
    );
}
