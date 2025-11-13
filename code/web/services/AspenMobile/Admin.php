<?php
class AspenMobile_Admin {
	public static function getAdminSection()
	{
		$section = new AdminSection('Aspen Mobile');
		$section->addAction(new AdminAction('Aspen Mobile Settings', 'Aspen Mobile settings', '/AspenMobile/Settings'), [true]);

		return $section;
	}
}
?>