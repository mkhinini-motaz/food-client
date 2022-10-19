import React from 'react';
import { Divider, Drawer, IconButton, Typography, Badge, } from '@material-ui/core';
import PersonIcon from "@material-ui/icons/Person";
import PersonAddIcon from '@material-ui/icons/PersonAdd';
import ExitToAppIcon from "@material-ui/icons/ExitToApp";
import ShoppingCart from "@material-ui/icons/ShoppingCart";
import LoyaltyIcon from '@material-ui/icons/Loyalty';
import InfoIcon from '@material-ui/icons/Info';
import HistoryIcon from '@material-ui/icons/History';

import { Home } from "@material-ui/icons";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { closeSideDrawer } from "../store/actions/sideDrawer";
import { COLOR_PRIMARY } from "../constants";
import Translate from "../components/common/Translate";
import { attemptClientLogout } from "../store/actions";

export default function SideDrawer(props) {
	const currentPath = window.location.pathname;
	const dispatch = useDispatch();
	const isOpen = useSelector(state => state.SideDrawerReducer.isOpen);
	const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
	const clientIsAuthenticated = !! localStorage.getItem("client_access_token");

	const paddingRule = selectedLangWriteFrom === 'left' ? 'pr-4' : ' pl-4 text-right ';
	const flexRowRule = selectedLangWriteFrom === 'left' ? '' : ' d-flex flex-row-reverse align-items-center ';
	const logoutFlexRowRule = selectedLangWriteFrom === 'left' ? '' : ' d-flex flex-row-reverse align-items-center ';
	const activeLinkStyle = { backgroundColor: COLOR_PRIMARY + '77' };

	let logoutLink         = '';
	let ordersLink 		   = '';
	let profileLink    	   = '';
	let registerLink       = '';
	let loyaltyProgramLink = '';
	if (clientIsAuthenticated) {
		logoutLink = (
			<div className={paddingRule + logoutFlexRowRule} onClick={() => dispatch(attemptClientLogout())}>
				<IconButton><ExitToAppIcon fontSize="large"/></IconButton>
				<Typography variant="body1" color="textPrimary" component="span">
					<Translate value="common:logout" />
				</Typography>
			</div>
		);
		loyaltyProgramLink = (
			<Link to="/loyalty">
            	<div className={paddingRule + flexRowRule} style={currentPath === '/loyalty' ? activeLinkStyle : {}} >
                    <IconButton><LoyaltyIcon fontSize="large"/></IconButton>
                    <Typography variant="body1" color="textPrimary" component="span">
                        <Translate value="common:loyalty_program" />
                    </Typography>
            	</div>
			</Link>
        );
		profileLink = (
			<Link to={"/profile"}>
				<div className={paddingRule + flexRowRule} style={currentPath === "/profile" ? activeLinkStyle : {}}>
					<IconButton><PersonIcon fontSize="large"/></IconButton>
					<Typography variant="body1" color="textPrimary" component="span">
						<Translate value={'common:profile'} />
					</Typography>
				</div>
			</Link>
		);
		ordersLink = (
			<Link to="/order">
				<div className={paddingRule + flexRowRule} style={currentPath === '/order' ? activeLinkStyle : {}} >
					<IconButton><HistoryIcon fontSize="large"/></IconButton>
					<Typography variant="body1" color="textPrimary" component="span">
						<Translate value="common:orders" />
					</Typography>
				</div>
			</Link>
		);
	} else {
		registerLink = (
			<Link to="/register" >
				<div className={paddingRule + flexRowRule} style={currentPath === '/register' ? activeLinkStyle : {}}>
					<IconButton><PersonAddIcon fontSize="large"/></IconButton>
					<Typography variant="body1" color="textPrimary" component="span">
						<Translate value="common:register" />
					</Typography>
				</div>
			</Link>
		);
		profileLink = (
			<Link to="/login" >
				<div className={paddingRule + flexRowRule} style={currentPath === '/login' ? activeLinkStyle : {}}>
					<IconButton><PersonIcon fontSize="large"/></IconButton>
					<Typography variant="body1" color="textPrimary" component="span">
						<Translate value="common:login" />
					</Typography>
				</div>
			</Link>
		);
	}

	const list = () => (
		<div
			role="presentation"
			onClick={() => dispatch(closeSideDrawer())}
			onKeyDown={() => dispatch(closeSideDrawer())}
			className="side_drawer"
		>
			<div className="p-1 text-center MuiPaper-elevation4 MuiToolbar-regular" style={{ backgroundColor: COLOR_PRIMARY + '77' }}>
				<Link to="/">
					<img width="100%" height="60px" src="/img/ghost.svg" alt="logo" />
				</Link>
			</div>
			<Divider />

			<Link to="/">
				<div className={'mt-3 ' + paddingRule + flexRowRule} style={currentPath === '/' ? activeLinkStyle : {}}>
					<IconButton><Home fontSize="large"/></IconButton>
					<Typography variant="body1" color="textPrimary" component="span">
						<Translate value="common:home" />
					</Typography>
				</div>
			</Link>

			<Link to="/cart">
				<div className={paddingRule + flexRowRule} style={currentPath === '/cart' ? activeLinkStyle : {}}>
					<IconButton>
						<ShoppingCart fontSize="large"/>
						{! props.cartCount ? "" : (
							<Badge
								badgeContent={props.cartCount}
								color="secondary"
							/>
						)}
					</IconButton>
					<Typography variant="body1" color="textPrimary" component="span">
						<Translate value="common:cart" />
					</Typography>
				</div>
			</Link>

			{ordersLink}
			{loyaltyProgramLink}
			{profileLink}
			{registerLink}

			<Link to="/about">
				<div className={paddingRule + flexRowRule} style={currentPath === '/about' ? activeLinkStyle : {}}>
					<IconButton>
						<InfoIcon fontSize="large"/>
					</IconButton>
					<Typography variant="body1" color="textPrimary" component="span">
						<Translate value="common:about" />
					</Typography>
				</div>
			</Link>

			{logoutLink}
		</div>
	);

	return (
		<div>
			<Drawer anchor={selectedLangWriteFrom} open={isOpen} onClose={() => dispatch(closeSideDrawer())}>
				{list()}
			</Drawer>
		</div>
	);
}
