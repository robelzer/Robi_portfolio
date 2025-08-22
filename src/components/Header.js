import React, { useState } from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    IconButton,
    Menu,
    MenuItem,
    useTheme,
    useMediaQuery,
    Divider,
    Fade,
    styled
} from '@mui/material';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import CodeIcon from '@mui/icons-material/Code';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import ArrowBack from '@mui/icons-material/ArrowBack';

// Styled components
const GradientAppBar = styled(AppBar)(({ theme }) => ({
    background: 'linear-gradient(135deg, #32a732 0%, #1a4a2c 100%)',
    borderBottom: `1px solid ${theme.palette.primary.light}`,
    backdropFilter: 'blur(10px)',
    backgroundColor: 'rgba(26, 42, 74, 0.9)',
    transition: 'all 0.3s ease',
}));

const BrandLink = styled(Link)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    marginRight: theme.spacing(2),
    textDecoration: 'none',
    '&:hover': {
        transform: 'scale(1.02)',
        transition: 'transform 0.3s ease'
    }
}));

const NavButton = styled(Button)(({ theme, isactive }) => ({
    padding: theme.spacing(1, 2),
    fontWeight: 600,
    letterSpacing: 0.5,
    color: isactive === 'true' ? theme.palette.secondary.light : theme.palette.common.white,
    borderRadius: 8,
    textTransform: 'none',
    position: 'relative',
    overflow: 'hidden',
    transition: 'all 0.3s ease',
    minWidth: 'auto',
    '&:before': {
        content: '""',
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: isactive === 'true' ? '100%' : '0%',
        height: 2,
        background: theme.palette.secondary.light,
        transition: 'width 0.3s ease'
    },
    '&:hover': {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        transform: 'translateY(-2px)',
        '&:before': {
            width: '100%'
        }
    }
}));

const KebabIconButton = styled(IconButton)(({ theme }) => ({
    color: theme.palette.common.white,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    '&:hover': {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        transform: 'scale(1.1)'
    },
    transition: 'all 0.3s ease',
    padding: theme.spacing(1.5),
    borderRadius: '50%',
    border: `1px solid ${theme.palette.primary.light}`,
    boxShadow: '0 0 10px rgba(100, 149, 237, 0.3)'
}));

export default function Header({ showBackButton = false }) {
    const theme = useTheme();
    const location = useLocation();
    const navigate = useNavigate();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [anchorEl, setAnchorEl] = useState(null);
    const [hoveredItem, setHoveredItem] = useState(null);

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleNavigation = (path) => {
        navigate(path);
        handleMenuClose();
    };

    const navItems = [
        { name: 'Home', path: '/' },
        { name: 'Projects', path: '/projects' },
        { name: 'Skills', path: '/skills' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
        { name: 'Profile', path: '/profile' }
    ];

    const isActive = (path) => {
        return location.pathname === path ||
            (path !== '/' && location.pathname.startsWith(path));
    };

    return (
        <GradientAppBar position="sticky" elevation={4}>
            <Toolbar sx={{
                maxWidth: { xs: '100%', md: '95%' },
                mx: 'auto',
                width: '100%',
                px: { xs: 2, md: 0 }
            }}>
                {showBackButton ? (
                    <Button
                        onClick={() => navigate(-1)}
                        startIcon={<ArrowBack />}
                        sx={{
                            color: theme.palette.common.white,
                            textTransform: 'none',
                            borderRadius: '8px',
                            mr: 2,
                            '&:hover': {
                                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                transform: 'translateX(-2px)'
                            },
                            transition: 'all 0.3s ease'
                        }}
                    >
                        Back
                    </Button>
                ) : (
                    <BrandLink to="/">
                        <CodeIcon sx={{
                            fontSize: 34,
                            mr: 1,
                            color: theme.palette.secondary.light
                        }} />
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                                letterSpacing: 1.2,
                                color: theme.palette.common.white,
                                textShadow: '0 0 10px rgba(100, 149, 237, 0.5)',
                                '&:hover': {
                                    color: theme.palette.secondary.light
                                }
                            }}
                        >
                            ROBEL ZERIHUN
                        </Typography>
                    </BrandLink>
                )}

                <Box sx={{ flexGrow: 1 }} />

                {isMobile ? (
                    <>
                        <KebabIconButton
                            size="large"
                            edge="end"
                            aria-label="menu"
                            onClick={handleMenuOpen}
                            aria-controls="mobile-menu"
                            aria-haspopup="true"
                        >
                            <MoreVertIcon fontSize="large" />
                        </KebabIconButton>
                        <Menu
                            id="mobile-menu"
                            anchorEl={anchorEl}
                            open={Boolean(anchorEl)}
                            onClose={handleMenuClose}
                            TransitionComponent={Fade}
                            PaperProps={{
                                sx: {
                                    background: 'rgba(26, 42, 74, 0.98)',
                                    backdropFilter: 'blur(20px)',
                                    border: `1px solid ${theme.palette.primary.light}`,
                                    width: '60vw',
                                    maxWidth: 300,
                                    py: 0,
                                    mt: 1,
                                    borderRadius: 12,
                                    overflow: 'hidden'
                                }
                            }}
                            MenuListProps={{
                                'aria-labelledby': 'mobile-menu',
                                sx: { py: 0 }
                            }}
                        >
                            {navItems.map((item, index) => (
                                <Box key={item.path}>
                                    <MenuItem
                                        onClick={() => {
                                            console.log(`Navigating to: ${item.path}`);
                                            handleNavigation(item.path);
                                        }}
                                        selected={isActive(item.path)}
                                        sx={{
                                            py: 2,
                                            background: isActive(item.path) ?
                                                'linear-gradient(90deg, rgba(58,74,107,0.5) 0%, rgba(26,42,74,0.8) 100%)' :
                                                'transparent',
                                            '&:hover': {
                                                background: 'linear-gradient(90deg, rgba(58,74,107,0.5) 0%, rgba(26,42,74,0.8) 100%)',
                                                transform: 'translateX(4px)'
                                            },
                                            transition: 'all 0.2s ease'
                                        }}
                                    >
                                        <Typography
                                            variant="subtitle1"
                                            sx={{
                                                fontWeight: 600,
                                                color: isActive(item.path) ?
                                                    theme.palette.secondary.light :
                                                    theme.palette.common.white,
                                                width: '100%'
                                            }}
                                        >
                                            {item.name}
                                        </Typography>
                                    </MenuItem>
                                    {index < navItems.length - 1 && (
                                        <Divider sx={{
                                            borderColor: 'rgba(255,255,255,0.1)',
                                            mx: 2
                                        }} />
                                    )}
                                </Box>
                            ))}
                        </Menu>
                    </>
                ) : (
                    <Box sx={{
                        display: 'flex',
                        gap: 1,
                        alignItems: 'center'
                    }}>
                        {navItems.map((item) => (
                            <NavButton
                                key={item.path}
                                onClick={() => handleNavigation(item.path)}
                                isactive={isActive(item.path).toString()}
                                onMouseEnter={() => setHoveredItem(item.name)}
                                onMouseLeave={() => setHoveredItem(null)}
                            >
                                {item.name}
                                {hoveredItem === item.name && (
                                    <Box
                                        sx={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            width: '100%',
                                            height: '100%',
                                            background: 'linear-gradient(90deg, rgba(58,74,107,0.1) 0%, rgba(26,42,74,0.2) 100%)',
                                            zIndex: -1
                                        }}
                                    />
                                )}
                            </NavButton>
                        ))}
                    </Box>
                )}
            </Toolbar>
        </GradientAppBar>
    );
}