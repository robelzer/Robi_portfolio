import React, { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Grid,
    Link,
    Divider,
    IconButton,
    useTheme,
    Container,
    TextField,
    Button,
    Snackbar,
    Alert,
    CircularProgress,
    Menu,
    MenuItem,
    useMediaQuery
} from '@mui/material';
import {
    GitHub as GitHubIcon,
    LinkedIn as LinkedInIcon,
    Twitter as TwitterIcon,
    Email as EmailIcon,
    Send as SendIcon,
    MoreVert as MoreVertIcon
} from '@mui/icons-material';

// Constants for reusable data
const SOCIAL_LINKS = [
    { icon: <GitHubIcon fontSize="small" />, url: "https://github.com/robelzer/", label: "GitHub" },
    { icon: <LinkedInIcon fontSize="small" />, url: "https://www.linkedin.com/in/robel-zerihun-siyum-730aa7240/", label: "LinkedIn" },
    { icon: <TwitterIcon fontSize="small" />, url: "https://x.com/robelzerihun4", label: "Twitter" },
    { icon: <EmailIcon fontSize="small" />, url: "mailto:robelzerihu01@gmail.com", label: "Email" }
];

const QUICK_LINKS = [
    { name: "Projects", path: "/projects" },
    { name: "Skills", path: "/skills" },
    { name: "Contact", path: "/contact" }
];

const CONTACT_INFO = [
    { text: "robelzerihu01@gmail.com", href: "mailto:robelzerihu01@gmail.com" },
    { text: "+251 (918) 405-048", href: "tel:+251918405048" },
    { text: "Gondar, Ethiopia", href: "https://maps.google.com/?q=Gondar,Ethiopia" }
];

export default function Footer() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const currentYear = new Date().getFullYear();
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [notification, setNotification] = useState({
        open: false,
        message: '',
        severity: 'success'
    });
    const [anchorEl, setAnchorEl] = useState(null);
    const [scrolled, setScrolled] = useState(false);

    // Handle scroll effect for subtle animation
    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 10;
            if (isScrolled !== scrolled) {
                setScrolled(isScrolled);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [scrolled]);

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleSubscribe = async (e) => {
        e.preventDefault();

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        setIsSubmitting(true);

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            showNotification('Thank you for subscribing!', 'success');
            setEmail('');
        } catch (error) {
            showNotification('Subscription failed. Please try again later.', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const showNotification = (message, severity) => {
        setNotification({
            open: true,
            message,
            severity
        });
    };

    const handleCloseNotification = (event, reason) => {
        if (reason === 'clickaway') return;
        setNotification(prev => ({ ...prev, open: false }));
    };

    const BrandLogo = () => (
        <Box sx={{
            width: 40,
            height: 40,
            bgcolor: theme.palette.primary.main,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%',
            mr: 2,
            color: 'common.white',
            fontWeight: 700,
            fontSize: '1.1rem',
            transition: 'transform 0.3s ease',
            '&:hover': {
                transform: 'rotate(15deg) scale(1.1)'
            }
        }}>
            RZ
        </Box>
    );

    return (
        <Box
            component="footer"
            sx={{
                bgcolor: 'background.paper',
                color: 'text.primary',
                py: 3,
                borderTop: `4px solid ${theme.palette.divider}`,
                boxShadow: scrolled ? theme.shadows[4] : 'none',
                transition: 'box-shadow 0.3s ease'
            }}
        >
            <Container maxWidth="lg">
                {isMobile ? (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                        {/* Mobile Header with Kebab Menu */}
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <BrandLogo />
                                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                    ROBEL Z.
                                </Typography>
                            </Box>
                            <IconButton
                                aria-label="footer menu"
                                aria-controls="footer-menu"
                                aria-haspopup="true"
                                onClick={handleMenuOpen}
                                sx={{
                                    color: 'text.secondary',
                                    '&:hover': {
                                        color: theme.palette.primary.main
                                    }
                                }}
                            >
                                <MoreVertIcon />
                            </IconButton>
                            <Menu
                                id="footer-menu"
                                anchorEl={anchorEl}
                                keepMounted
                                open={Boolean(anchorEl)}
                                onClose={handleMenuClose}
                                PaperProps={{
                                    sx: {
                                        mt: 1,
                                        minWidth: 200,
                                        boxShadow: theme.shadows[4],
                                        '& .MuiMenuItem-root': {
                                            py: 1.5,
                                            '&:hover': {
                                                backgroundColor: theme.palette.action.hover
                                            }
                                        }
                                    }
                                }}
                            >
                                <Typography variant="subtitle2" sx={{ px: 2, py: 1, fontWeight: 600 }}>
                                    Navigation
                                </Typography>
                                {QUICK_LINKS.map(({ name, path }) => (
                                    <MenuItem key={name} onClick={handleMenuClose} component={Link} href={path}>
                                        {name}
                                    </MenuItem>
                                ))}
                                <Divider />
                                <Typography variant="subtitle2" sx={{ px: 2, py: 1, fontWeight: 600 }}>
                                    Contact
                                </Typography>
                                {CONTACT_INFO.map(({ text, href }, index) => (
                                    <MenuItem key={index} onClick={handleMenuClose} component={Link} href={href}>
                                        {text}
                                    </MenuItem>
                                ))}
                            </Menu>
                        </Box>

                        {/* Brand Info */}
                        <Box>
                            <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
                                Full-stack developer |Electrical and Computer Engineer creating digital solutions
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 1 }}>
                                {SOCIAL_LINKS.map(({ icon, url, label }) => (
                                    <IconButton
                                        key={label}
                                        href={url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        size="small"
                                        sx={{
                                            border: `2px solid ${theme.palette.divider}`,
                                            color: 'text.secondary',
                                            '&:hover': {
                                                bgcolor: theme.palette.primary.main,
                                                color: 'common.white',
                                                borderColor: theme.palette.primary.main
                                            }
                                        }}
                                    >
                                        {icon}
                                    </IconButton>
                                ))}
                            </Box>
                        </Box>

                        {/* Newsletter */}
                        <Box>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                                Subsribe Me
                            </Typography>
                            <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
                                Subscribe for updates
                            </Typography>
                            <Box
                                component="form"
                                onSubmit={handleSubscribe}
                                sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
                                noValidate
                            >
                                <TextField
                                    size="small"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Your email"
                                    variant="outlined"
                                    required
                                    disabled={isSubmitting}
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '4px',
                                            fontSize: '0.9rem'
                                        }
                                    }}
                                />
                                <Button
                                    type="submit"
                                    variant="contained"
                                    color="primary"
                                    disabled={isSubmitting}
                                    startIcon={isSubmitting ? <CircularProgress size={20} /> : <SendIcon />}
                                    sx={{
                                        alignSelf: 'flex-start',
                                        px: 3,
                                        py: 1,
                                        fontSize: '0.9rem',
                                        textTransform: 'none',
                                        borderRadius: '4px',
                                        fontWeight: 500
                                    }}
                                >
                                    {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                                </Button>
                            </Box>
                        </Box>
                    </Box>
                ) : (
                    <Grid container spacing={4}>
                        {/* Brand Column */}
                        <Grid item xs={12} md={3}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <BrandLogo />
                                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                    ROBEL Z.
                                </Typography>
                            </Box>
                            <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
                                Full-stack developer | Electrical ad Computer Engineer creating digital solutions
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 1 }}>
                                {SOCIAL_LINKS.map(({ icon, url, label }) => (
                                    <IconButton
                                        key={label}
                                        href={url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        size="small"
                                        sx={{
                                            border: `2px solid ${theme.palette.divider}`,
                                            color: 'text.secondary',
                                            '&:hover': {
                                                bgcolor: theme.palette.primary.main,
                                                color: 'common.white',
                                                borderColor: theme.palette.primary.main
                                            }
                                        }}
                                    >
                                        {icon}
                                    </IconButton>
                                ))}
                            </Box>
                        </Grid>

                        {/* Navigation Column */}
                        <Grid item xs={12} md={3}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                                Go To
                            </Typography>
                            <Box sx={{ display: 'grid', gap: 1.5 }}>
                                {QUICK_LINKS.map(({ name, path }) => (
                                    <Link
                                        key={name}
                                        href={path}
                                        color="text.secondary"
                                        underline="hover"
                                        sx={{
                                            fontSize: '0.9rem',
                                            transition: 'all 0.2s',
                                            '&:hover': {
                                                color: theme.palette.primary.main,
                                                transform: 'translateX(4px)'
                                            }
                                        }}
                                    >
                                        {name}
                                    </Link>
                                ))}
                            </Box>
                        </Grid>

                        {/* Contact Column */}
                        <Grid item xs={12} md={3}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                                Contact
                            </Typography>
                            <Box sx={{ display: 'grid', gap: 1.5 }}>
                                {CONTACT_INFO.map(({ text, href }, index) => (
                                    <Link
                                        key={index}
                                        href={href}
                                        color="text.secondary"
                                        underline="hover"
                                        variant="body2"
                                        sx={{
                                            display: 'block',
                                            transition: 'all 0.2s',
                                            '&:hover': {
                                                color: theme.palette.primary.main
                                            }
                                        }}
                                    >
                                        {text}
                                    </Link>
                                ))}
                            </Box>
                        </Grid>

                        {/* Newsletter Column */}
                        <Grid item xs={12} md={3}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                                Updates
                            </Typography>
                            <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
                                Subscribe  me
                            </Typography>
                            <Box
                                component="form"
                                onSubmit={handleSubscribe}
                                sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
                                noValidate
                            >
                                <TextField
                                    size="small"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Your email"
                                    variant="outlined"
                                    required
                                    disabled={isSubmitting}
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '4px',
                                            fontSize: '0.9rem',
                                            '&.Mui-focused fieldset': {
                                                borderColor: theme.palette.primary.main
                                            }
                                        }
                                    }}
                                />
                                <Button
                                    type="submit"
                                    variant="contained"
                                    color="primary"
                                    disabled={isSubmitting}
                                    startIcon={isSubmitting ? <CircularProgress size={20} /> : <SendIcon />}
                                    sx={{
                                        alignSelf: 'flex-start',
                                        px: 3,
                                        py: 1,
                                        fontSize: '0.9rem',
                                        textTransform: 'none',
                                        borderRadius: '4px',
                                        fontWeight: 500,
                                        transition: 'all 0.3s',
                                        '&:hover': {
                                            transform: 'translateY(-2px)',
                                            boxShadow: theme.shadows[4]
                                        }
                                    }}
                                >
                                    {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                                </Button>
                            </Box>
                        </Grid>
                    </Grid>
                )}

                <Divider sx={{ my: 4, borderColor: theme.palette.divider }} />

                <Box sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 2
                }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        © {currentYear} Robel Zerihun. All rights reserved.
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Designed by Robel Zerihun Siyum
                    </Typography>
                </Box>
            </Container>

            {/* Notification System */}
            <Snackbar
                open={notification.open}
                autoHideDuration={6000}
                onClose={handleCloseNotification}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                sx={{
                    '& .MuiSnackbarContent-root': {
                        backgroundColor: theme.palette.mode === 'dark' ?
                            theme.palette.grey[800] : theme.palette.grey[100],
                        color: theme.palette.text.primary
                    }
                }}
            >
                <Alert
                    onClose={handleCloseNotification}
                    severity={notification.severity}
                    sx={{ width: '100%' }}
                    variant="filled"
                >
                    {notification.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}