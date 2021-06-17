import React from 'react';
import { Divider, Drawer, IconButton, Typography, Badge, } from '@material-ui/core';
import PersonIcon from "@material-ui/icons/Person";
import PersonAddIcon from '@material-ui/icons/PersonAdd';
import ExitToAppIcon from "@material-ui/icons/ExitToApp";
import ShoppingCartOutlinedIcon from "@material-ui/icons/ShoppingCartOutlined";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { closeSideDrawer } from "../store/actions/sideDrawer";
import { COLOR_PRIMARY } from "../constants";
import Translate from "../components/common/Translate";
import { attemptClientLogout } from "../store/actions";

export default function SideDrawer(props) {
	const dispatch = useDispatch();
	const isOpen = useSelector(state => state.SideDrawerReducer.isOpen);
	const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
	const authClient = useSelector(state => state.AuthReducer.authClient);
	const clientIsAuthenticated = !!localStorage.getItem("client_access_token") && !!authClient.id;

	let logoutLink = '';
	let registerLink = '';
	if (clientIsAuthenticated) {
		logoutLink = (
			<div className="pr-4">
				<IconButton
					onClick={() => dispatch(attemptClientLogout())}
				>
					<ExitToAppIcon />
				</IconButton>
				<Typography variant="body1" color="textPrimary" component="span">
					<Translate value="common:logout" />
				</Typography>
			</div>
		);
	} else {
		registerLink = (
			<div className="pr-4">
				<Link to="/register">
					<IconButton><PersonAddIcon /></IconButton>
					<Typography variant="body1" color="textPrimary" component="span">
						<Translate value="common:register" />
					</Typography>
				</Link>
			</div>
		);
	}

	const list = () => (
		<div
			role="presentation"
			onClick={() => dispatch(closeSideDrawer())}
			onKeyDown={() => dispatch(closeSideDrawer())}
			className="side_drawer"
		>
			<div className="p-1 text-center MuiPaper-elevation4 MuiToolbar-regular" style={{ backgroundColor: COLOR_PRIMARY }}>
				<Link to="/">
					<img width="50px" height="50px" src="/img/ghost1.svg" alt="logo" />
				</Link>
			</div>
			<Divider />

			<div className="pr-4">
				<Link to={clientIsAuthenticated ? "/profile" : "/login"}>
					<IconButton><PersonIcon /></IconButton>
					<Typography variant="body1" color="textPrimary" component="span">
						<Translate value={'common:' + (clientIsAuthenticated ? "profile" : "login")} />
					</Typography>
				</Link>
			</div>
			{registerLink}

			<div className="pr-4">
				<Link to="/cart">
					<IconButton>
						<ShoppingCartOutlinedIcon />
						{! props.cartCount ? "" : (
							<Badge
								badgeContent={props.cartCount}
								color="secondary"
								style={{ left: "3px" }}
							/>
						)}
					</IconButton>
					<Typography variant="body1" color="textPrimary" component="span">
						<Translate value="common:cart" />
					</Typography>
				</Link>
			</div>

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
