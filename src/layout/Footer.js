import React from "react";
import { IconButton, Grid } from "@material-ui/core";
import Translate from "../components/common/Translate";
import {
	Facebook as FacebookIcon,
	Twitter as TwitterIcon,
	Instagram as InstagramIcon,
} from "@material-ui/icons";
import { TWITTER_URL, INSTAGRAM_URL, FACEBOOK_URL } from "../constants";

class Footer extends React.Component {
	render() {
		return (
			<footer className="footer-container">
				<Grid container>
					<Grid
						item
						container
						sm={1}
						xs={12}
						alignItems="center"
						justify="center"
					>
						<div className="footer-logo">
							<img
								width="50px"
								height="50px"
								src="/img/ghost1.svg"
								alt="logo"
							/>
						</div>
					</Grid>
					<Grid item sm={9} xs={12} container justify="center">
						<Translate value="common:about" />
					</Grid>
					<Grid item sm={2} xs={12} container justify="center">
						<IconButton
							href={FACEBOOK_URL}
							component="a"
							target="_blank"
							rel="noreferrer"
							aria-label="Facebook"
						>
							<FacebookIcon style={{ color: "#4267B2" }} />
						</IconButton>
						<IconButton
							href={TWITTER_URL}
							component="a"
							target="_blank"
							rel="noreferrer"
							aria-label="Twitter"
						>
							<TwitterIcon style={{ color: "#1DA1F2" }} />
						</IconButton>
						<IconButton
							href={INSTAGRAM_URL}
							component="a"
							target="_blank"
							rel="noreferrer"
							aria-label="Instagram"
						>
							<InstagramIcon style={{ color: "#8a3ab9" }} />
						</IconButton>
					</Grid>
				</Grid>
				<Grid container justify="center" className="copy-right">
					<Translate value="common:copyright" />
				</Grid>
			</footer>
		);
	}
}

export default Footer;
