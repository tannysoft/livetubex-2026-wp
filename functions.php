<?php
/**
 * LiveTubeX FSE theme bootstrap.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! defined( 'LIVETUBEX_VERSION' ) ) {
	define( 'LIVETUBEX_VERSION', '1.0.0' );
}

/**
 * Theme setup.
 */
function livetubex_setup() {
	load_theme_textdomain( 'livetubex', get_template_directory() . '/languages' );

	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'editor-styles' );
	add_theme_support( 'wp-block-styles' );
	add_theme_support( 'align-wide' );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );

	add_editor_style( 'style.css' );
	add_editor_style( 'assets/editor.css' );

	register_nav_menus(
		array(
			'primary' => __( 'Primary Menu', 'livetubex' ),
			'footer'  => __( 'Footer Menu', 'livetubex' ),
		)
	);
}
add_action( 'after_setup_theme', 'livetubex_setup' );

/**
 * Enqueue front-end assets.
 */
function livetubex_assets() {
	$style_path = get_template_directory() . '/style.css';
	$style_ver  = file_exists( $style_path ) ? (string) filemtime( $style_path ) : LIVETUBEX_VERSION;

	wp_enqueue_style(
		'livetubex-style',
		get_stylesheet_uri(),
		array(),
		$style_ver
	);

	// Adobe Fonts (Typekit) — Aktiv Grotesk Thai.
	wp_enqueue_style(
		'livetubex-typekit',
		'https://use.typekit.net/qnh3azp.css',
		array(),
		null
	);

	$js_path = get_template_directory() . '/assets/app.js';
	$js_ver  = file_exists( $js_path ) ? (string) filemtime( $js_path ) : LIVETUBEX_VERSION;

	wp_enqueue_script(
		'livetubex-app',
		get_template_directory_uri() . '/assets/app.js',
		array(),
		$js_ver,
		true
	);
}
add_action( 'wp_enqueue_scripts', 'livetubex_assets' );

/**
 * Register block patterns.
 */
function livetubex_register_block_patterns() {
	if ( ! class_exists( 'WP_Block_Patterns_Registry' ) ) {
		return;
	}
	register_block_pattern_category(
		'livetubex',
		array( 'label' => __( 'LiveTubeX', 'livetubex' ) )
	);
}
add_action( 'init', 'livetubex_register_block_patterns' );

/**
 * Make block button styles available.
 */
function livetubex_register_block_styles() {
	register_block_style(
		'core/button',
		array(
			'name'  => 'brand',
			'label' => __( 'Brand', 'livetubex' ),
		)
	);
	register_block_style(
		'core/button',
		array(
			'name'  => 'ghost',
			'label' => __( 'Ghost', 'livetubex' ),
		)
	);
}
add_action( 'init', 'livetubex_register_block_styles' );

/**
 * Helper: emit an asset URL.
 */
function livetubex_asset( $path ) {
	return esc_url( get_template_directory_uri() . '/' . ltrim( $path, '/' ) );
}

/**
 * Body class additions to help template-aware styling.
 */
function livetubex_body_class( $classes ) {
	$classes[] = 'livetubex';
	if ( is_front_page() ) {
		$classes[] = 'has-transparent-header';
	}
	return $classes;
}
add_filter( 'body_class', 'livetubex_body_class' );
