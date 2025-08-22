import React, { useState } from 'react';
import {
    Container,
    Typography,
    Button,
    Box,
    useTheme,
    Avatar,
    IconButton,
    Menu,
    MenuItem,
    AppBar,
    Toolbar,
    useMediaQuery,
    Link
} from '@mui/material';
import {
    ArrowDownward,
    Menu as MenuIcon,
    Home as HomeIcon,
    Work as WorkIcon,
    Info as InfoIcon,
    ContactMail as ContactIcon,
    Code as CodeIcon
} from '@mui/icons-material';

import logo from '../asset/images/rova.jpg';

export default function Home() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const navItems = [
        { name: 'Home', icon: <HomeIcon sx={{ mr: 1 }} />, path: '/' },
        { name: 'About', icon: <InfoIcon sx={{ mr: 1 }} />, path: '/about' },
        { name: 'Projects', icon: <WorkIcon sx={{ mr: 1 }} />, path: '/projects' },
        { name: 'Skills', icon: <CodeIcon sx={{ mr: 1 }} />, path: '/skills' },

        { name: 'Contact', icon: <ContactIcon sx={{ mr: 1 }} />, path: '/contact' },
    ];

    return (
        <>
            {/* Responsive AppBar */}
            <AppBar position="fixed" sx={{
                backgroundColor: theme.palette.background.default,
                color: theme.palette.text.primary,
                boxShadow: 'none',
                borderBottom: `1px solid ${theme.palette.divider}`,
                backdropFilter: 'blur(8px)',
                backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05))',
            }}>
                <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 4 } }}>
                    {/* Logo on left */}
                    <Link
                        to="/"
                        style={{
                            textDecoration: 'none',
                            color: 'inherit',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '16px'
                        }}
                    >
                        <Avatar
                            src={logo}
                            alt="Logo"
                            sx={{
                                width: 40,
                                height: 40,
                                border: `2px solid ${theme.palette.primary.main}`,
                                boxShadow: theme.shadows[4],
                            }}
                        />
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            Robel | Full Stack Developer
                        </Typography>
                    </Link>

                    {/* Desktop Navigation */}
                    {!isMobile && (
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            {navItems.map((item) => (
                                <Button
                                    key={item.name}
                                    href={item.path}
                                    color="inherit"
                                    startIcon={item.icon}
                                    sx={{
                                        textTransform: 'none',
                                        fontWeight: 500,
                                        borderRadius: '8px',
                                        px: 2,
                                        py: 1,
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            backgroundColor: theme.palette.action.hover,
                                            transform: 'translateY(-2px)',
                                        }
                                    }}
                                >
                                    {item.name}
                                </Button>
                            ))}
                        </Box>
                    )}

                    {/* Mobile Navigation */}
                    {isMobile && (
                        <IconButton
                            size="large"
                            edge="end"
                            color="inherit"
                            aria-label="menu"
                            onClick={handleMenuOpen}
                            sx={{
                                color: theme.palette.primary.main,
                                '&:hover': {
                                    backgroundColor: theme.palette.action.hover,
                                }
                            }}
                        >
                            <MenuIcon fontSize="large" />
                        </IconButton>
                    )}
                </Toolbar>

                {/* Mobile Menu */}
                <Menu
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleMenuClose}
                    PaperProps={{
                        elevation: 8,
                        sx: {
                            backgroundColor: theme.palette.background.paper,
                            minWidth: 250,
                            borderRadius: '12px',
                            overflow: 'hidden',
                            mt: 1,
                            '& .MuiMenuItem-root': {
                                padding: '12px 20px',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    backgroundColor: theme.palette.action.hover,
                                    transform: 'translateX(5px)',
                                }
                            }
                        }
                    }}
                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                >
                    {navItems.map((item) => (
                        <MenuItem
                            key={item.name}
                            onClick={handleMenuClose}
                            component={Link}
                            href={item.path}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                {item.icon}
                                <Typography variant="body1" sx={{ ml: 1 }}>
                                    {item.name}
                                </Typography>
                            </Box>
                        </MenuItem>
                    ))}
                </Menu>
            </AppBar>

            {/* Main Content */}
            <Container
                maxWidth="lg"
                sx={{
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    px: 3,
                    py: 8,
                    pt: { xs: '80px', md: '100px' },
                }}
            >
                <Box
                    sx={{
                        maxWidth: '800px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 3,
                    }}
                >
                    {/* Animated Avatar */}
                    <Avatar
                        src={logo}
                        alt="Robel Zerihun"
                        sx={{
                            width: { xs: 180, md: 280 },
                            height: { xs: 180, md: 280 },
                            mb: 2,
                            boxShadow: theme.shadows[16],
                            border: `5px solid ${theme.palette.primary.main}`,
                            transition: 'all 0.5s ease',
                            '&:hover': {
                                transform: 'scale(1.05) rotate(5deg)',
                            },
                            animation: 'pulse 4s infinite, float 6s ease-in-out infinite',
                        }}
                        variant="circular"
                    />

                    {/* Animated Typography */}
                    <Typography
                        variant={isMobile ? "h5" : "h4"}
                        component="h2"
                        sx={{
                            fontWeight: 400,
                            color: theme.palette.text.secondary,
                            mb: 3,
                            lineHeight: 1.5,
                            transition: 'all 0.5s ease',
                            '&:hover': {
                                color: theme.palette.text.primary,
                            }
                        }}
                    >
                        I'm <span style={{
                            color: theme.palette.primary.main,
                            fontWeight: 600,
                            textShadow: `0 0 10px ${theme.palette.primary.light}`
                        }}>Robel Zerihun</span>,
                        a full-stack developer passionate about creating web applications.
                    </Typography>

                    {/* Animated Button */}
                    <Button
                        variant="contained"
                        color="primary"
                        size={isMobile ? "medium" : "large"}
                        href="/projects"
                        sx={{
                            px: { xs: 4, md: 5 },
                            py: { xs: 1.2, md: 1.8 },
                            fontSize: { xs: '1rem', md: '1.2rem' },
                            fontWeight: 700,
                            borderRadius: '12px',
                            textTransform: 'none',
                            letterSpacing: '0.5px',
                            boxShadow: `0 4px 20px ${theme.palette.primary.light}`,
                            position: 'relative',
                            overflow: 'hidden',
                            '&:hover': {
                                transform: 'translateY(-3px)',
                                boxShadow: `0 6px 24px ${theme.palette.primary.main}`,
                                backgroundColor: theme.palette.primary.dark,
                                '&::after': {
                                    transform: 'translateX(0)',
                                }
                            },
                            '&::after': {
                                content: '""',
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                background: `linear-gradient(45deg, transparent 25%, rgba(255,255,255,0.2) 50%, transparent 75%)`,
                                backgroundSize: '400%',
                                transform: 'translateX(-100%)',
                                transition: 'transform 0.6s ease',
                            },
                            transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                            animation: 'pulse 2s infinite 3s',
                        }}
                    >
                        View My Work
                    </Button>

                    {/* Animated Arrow */}
                    <Box sx={{ mt: 6 }}>
                        <ArrowDownward
                            sx={{
                                fontSize: { xs: '2rem', md: '2.5rem' },
                                color: theme.palette.primary.main,
                                animation: 'float 2s ease-in-out infinite',
                            }}
                        />
                    </Box>
                </Box>
            </Container>

            {/* Global Animations */}
            <style jsx global>{`
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                    100% { transform: translateY(0px); }
                }
                @keyframes pulse {
                    0% { box-shadow: 0 0 0 0 ${theme.palette.primary.light}; }
                    70% { box-shadow: 0 0 0 15px rgba(63, 81, 181, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(63, 81, 181, 0); }
                }
            `}</style>
        </>
    );
}