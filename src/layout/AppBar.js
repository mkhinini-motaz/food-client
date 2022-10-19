import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Badge, IconButton, MenuItem, Tooltip, } from "@material-ui/core";
import HistoryIcon from '@material-ui/icons/History';
import PersonAddIcon from '@material-ui/icons/PersonAdd';
import PersonIcon from '@material-ui/icons/Person';
import ExitToAppIcon from "@material-ui/icons/ExitToApp";
import ShoppingCart from "@material-ui/icons/ShoppingCart";
import LoyaltyIcon from '@material-ui/icons/Loyalty';
import MenuIcon from '@material-ui/icons/Menu';
import { Home } from "@material-ui/icons";

import { attemptClientLogout } from "../store/actions";
import BackToTop from "../components/common/BackToTop";
import I18nSelect from "../components/common/I18nSelect";
import Translate from "../components/common/Translate";
import { openSideDrawer } from "../store/actions/sideDrawer";

export default function AppBar(props) {
	const dispatch = useDispatch();
	const clientIsAuthenticated = !! localStorage.getItem("client_access_token");
	const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
	const marginRule = selectedLangWriteFrom === 'left' ? 'ml-auto' : 'mr-auto';

	const styles = {
		logoLink: { textDecoration: "none", fontWeight: 500, fontSize: "1.25rem" },
	};
	if (props.appbarLinkColor) {
		styles.logoLink.color = props.appbarLinkColor;
	}

	let loginButton    = '';
	let logoutButton   = '';
	let ordersButton   = '';
	let loyaltyButton  = '';
	let registerButton = '';
	if (clientIsAuthenticated) {
		logoutButton = (
			<MenuItem className="mx-1 menu-item">
				<Tooltip title={<Translate value="common:logout" />} >
					<IconButton
						variant="contained"
						onClick={() => dispatch(attemptClientLogout())}
					>
						<ExitToAppIcon />
					</IconButton>
				</Tooltip>
			</MenuItem>
		);
		ordersButton = (
			<MenuItem className="mx-1 menu-item">
				<Tooltip title={<Translate value="common:orders" />} >
					<IconButton
						to="/order"
						variant="contained"
						component={Link}
					>
						<HistoryIcon />
					</IconButton>
				</Tooltip>
			</MenuItem>
		);
		loyaltyButton = <MenuItem className={'menu-item'}>
			<Tooltip title={<Translate value={"common:loyalty_program"} />} >
				<IconButton to={"/loyalty"} component={Link} >
					<LoyaltyIcon />
				</IconButton>
			</Tooltip>
		</MenuItem>;
	} else {
		registerButton = (
			<MenuItem className="mx-1 menu-item">
				<Tooltip title={<Translate value="common:register" />} >
					<IconButton
						to="/register"
						component={Link}
						variant="contained"
					>
						<PersonAddIcon />
					</IconButton>
				</Tooltip>
			</MenuItem>
		);
		loginButton = (
			<MenuItem className={'menu-item'}>
				<Tooltip title={<Translate value={clientIsAuthenticated ? "common:profile" : "common:login"} />} >
					<IconButton
						to={"/login"}
						component={Link}
					>
						<PersonIcon />
					</IconButton>
				</Tooltip>
			</MenuItem>
		);
	}

	return (
		<BackToTop appbarBackgroundColor={props.appbarBackgroundColor}>
			<IconButton
				aria-label="open drawer"
				onClick={() => dispatch(openSideDrawer())}
				variant="contained"
				edge="start"
				className="color_white"
			>
				<MenuIcon />
			</IconButton>

			<MenuItem className={'menu-item ' + marginRule}>
				<Tooltip title={<Translate value="common:home" />} >
					<IconButton to="/" component={Link} >
						<Home />
					</IconButton>
				</Tooltip>
			</MenuItem>

			{loginButton}
			{registerButton}
			{loyaltyButton}
			{ordersButton}

			<MenuItem className="menu-item">
				<I18nSelect />
			</MenuItem>

			{logoutButton}

			<MenuItem className="menu-item" style={{ minWidth: '55px' }}>
				<Tooltip title={<Translate value="common:cart" />} >
					<IconButton aria-label="cart" component={Link} to="/cart">
						<ShoppingCart />
						{! props.cartCount ? (
							""
						) : (
							<Badge
								badgeContent={props.cartCount}
								color="secondary"
								style={{ left: "5px" }}
							/>
						)}
					</IconButton>
				</Tooltip>
			</MenuItem>
		</BackToTop>
	);
}
