/* W3Schools Tools showcase — a rotating promo unit for the /tools/ catalogue.
 *
 * Usage (declarative — mounts itself on DOM ready):
 *   <div data-ws-tools-showcase="hero"></div>
 *   <script src="/tools/showcase.js"></script>
 *
 * Usage (programmatic — for slots built by other scripts):
 *   WsToolsShowcase.mount(element, 'square');
 *
 * Formats:  hero  100% x 350   |  square  300x300
 *           wide  160x300      |  sky     120x300
 *           auto  picks square/sky/wide from the viewport, tracking the sidebar slot's
 *                 990 / 1260 / 1700 breakpoints, and re-formats on resize.
 *
 * The TOOLS table below is GENERATED from the tool pages themselves — each entry is
 * [slug, og:title, tool-hero-tagline] for every /tools/tool_*.php that has a matching
 * screenshots/<slug>.webp. Delegating converter stubs (tool_png_to_jpg.php etc.) are
 * excluded on purpose: their copy is templated by the engine .inc and they would
 * crowd the rotation with near-identical entries. To regenerate, re-scan the tool
 * pages for og:title + .tool-hero-tagline and rebuild the array.
 */
(function () {
  var SHOTS = '/tools/screenshots/showcase/';
  var FALLBACK = SHOTS + 'tool_meme_generator_square.png';
  var LINK = '/tools/';
  var INTERVAL = 7000;

  var TOOLS = [
    ["tool_aes_encrypt","AES Encrypt / Decrypt","Encrypt and decrypt text securely in your browser using AES-256-GCM with a password-derived key."],
    ["tool_aspect_ratio","Aspect Ratio Calculator","Calculate and convert aspect ratios for images, video, and responsive design."],
    ["tool_audio_converter","Audio to WAV Converter","Convert MP3, OGG, M4A, FLAC, and other audio files to uncompressed WAV format."],
    ["tool_audio_cutter","Audio Cutter","Cut a section out of an audio file. Drag across the waveform to select the part to keep."],
    ["tool_audio_info","Audio Metadata Viewer","View the duration, sample rate, channels, and estimated bitrate of an audio file."],
    ["tool_audio_joiner","Audio Joiner","Join several audio files into one continuous track. Reorder them, then export as WAV."],
    ["tool_audio_volume","Audio Volume & Fade","Make an audio file louder or quieter and add smooth fade-in and fade-out effects."],
    ["tool_background_remover","Background Remover","Cut the background out of a photo automatically using an AI model that runs in your browser. Your image is never..."],
    ["tool_barcode_generator","Barcode Generator","Create CODE128, EAN, UPC, CODE39 and ITF-14 barcodes and download them as SVG or PNG."],
    ["tool_base32","Base32 Encode/Decode","Encode text to Base32 or decode Base32 back to text, using the standard RFC 4648 alphabet (A-Z, 2-7)."],
    ["tool_base58","Base58 Encode/Decode","Encode text to Base58 or decode Base58 back to text, using the Bitcoin alphabet."],
    ["tool_base64","Base64 Encode/Decode","Encode text to Base64 or decode Base64 to text."],
    ["tool_bcrypt","Bcrypt Hash Generator","Generate and verify bcrypt password hashes."],
    ["tool_binary_calculator","Binary and Bitwise Calculator","Enter two integers (decimal, or hexadecimal with a 0x prefix) to see the result of bitwise AND, OR, XOR, NOT, and shift..."],
    ["tool_border_radius","Border Radius Generator","Create CSS border-radius values visually with independent corner control."],
    ["tool_bulk_image_compress","Bulk Image Compressor","Compress many images together to a target file size or a fixed quality, then download them all."],
    ["tool_case_converter","Case Converter","Convert text between different casing styles used in programming."],
    ["tool_char_counter","Character Counter","Count characters, words, sentences, paragraphs, and lines in real time. Check your text against common social media and..."],
    ["tool_chmod","Chmod Calculator","Calculate Unix file permissions in numeric and symbolic notation."],
    ["tool_code_preview","Online Code Editors and Compilers","Write, edit, and run code directly in your browser."],
    ["tool_color_blindness","Color Blindness Simulator","Upload an image to see how it looks to people with different types of color blindness."],
    ["tool_color_converter","Color Converter","Convert colors between HEX, RGB, HSL, and HSV formats."],
    ["tool_color_name","Color Name Finder","Enter a hex or RGB color to find the closest matching named CSS color."],
    ["tool_color_palette","Color Palette Generator","Generate harmonious color palettes from a base color using color theory."],
    ["tool_color_picker","Color Picker","This tool helps you pick colors and see how they look in different contexts."],
    ["tool_color_shades","Shades and Tints Generator","Pick a base color and generate matching tints, shades, and tones. Click any swatch to copy its hex code."],
    ["tool_contrast_checker","Color Contrast Checker","Check the contrast ratio between a text color and a background color and see if it passes WCAG accessibility guidelines."],
    ["tool_crc32","CRC32 Checksum Calculator","Compute the CRC32 checksum of text or a file using the standard IEEE 802.3 polynomial. The result is shown as..."],
    ["tool_cron","Cron Expression Parser","Parse cron expressions and see a human-readable explanation with next run times."],
    ["tool_cron_builder","Cron Expression Builder","Build a cron expression with dropdowns and see a plain-English description plus the next run times."],
    ["tool_css_animation","CSS Animation Generator","Create CSS keyframe animations visually with live preview."],
    ["tool_css_blob","CSS Blob Generator","Generate organic blob shapes with the border-radius property and copy the code."],
    ["tool_css_button","CSS Button Generator","Design custom CSS buttons visually and copy the code, including hover styles."],
    ["tool_css_clip_path","CSS Clip Path Generator","Create CSS clip-path shapes visually with presets and custom polygon editing."],
    ["tool_css_columns","CSS Multi-Column Generator","Create CSS multi-column layouts visually with live preview."],
    ["tool_css_cubic_bezier","Cubic Bezier Editor","Drag the control points to design a custom easing curve and copy the code."],
    ["tool_css_filter","CSS Filter Generator","Apply CSS filter effects to images with live preview."],
    ["tool_css_flexbox","CSS Flexbox Playground","Experiment with Flexbox properties and see the results in real time."],
    ["tool_css_formatter","CSS Formatter","Format (beautify) or minify CSS code."],
    ["tool_css_glassmorphism","Glassmorphism Generator","Create frosted-glass UI effects visually and copy the CSS code."],
    ["tool_css_gradient","CSS Gradient Generator","Create beautiful CSS gradients visually and copy the code."],
    ["tool_css_grid","CSS Grid Generator","Create CSS Grid layouts visually and copy the code."],
    ["tool_css_loader","CSS Loader Generator","Create animated CSS loaders visually and copy the HTML and CSS code."],
    ["tool_css_minifier","CSS/JS Minifier","Minify CSS or JavaScript code to reduce file size."],
    ["tool_css_neumorphism","Neumorphism Generator","Create soft-UI (neumorphic) elements visually and copy the CSS code."],
    ["tool_css_shadow","CSS Box Shadow Generator","Create CSS box shadows visually and copy the code."],
    ["tool_css_transform","CSS Transform Generator","Create CSS transform effects with live preview - rotate, scale, skew, translate, and 3D."],
    ["tool_css_units","CSS Unit Converter","Convert between px, rem, em, pt, vw, and vh units."],
    ["tool_csv_markdown","CSV to Markdown Table","Paste CSV data and convert it into a Markdown table. Supports quoted fields, custom delimiters, and column alignment."],
    ["tool_csv_viewer","CSV Viewer","View CSV data as a formatted, sortable table."],
    ["tool_curl_converter","cURL to Code Converter","Paste a curl command and generate equivalent JavaScript fetch() or Python requests code."],
    ["tool_data_generator","Mock Data Generator","Generate realistic fake data for testing - names, emails, addresses, and more."],
    ["tool_date_calculator","Date and Age Calculator","Calculate the difference between two dates, add or subtract time from a date, or work out an exact age."],
    ["tool_demotivational_poster","Demotivational Poster Maker","Turn an image into the classic black-framed motivational-poster parody with a title and caption."],
    ["tool_device_mockup","Device Mockup Generator","Upload a screenshot and place it inside a device frame. Download as PNG."],
    ["tool_diff","Text Diff","Compare two texts and see the differences highlighted."],
    ["tool_dockerfile_generator","Dockerfile Generator","Fill in the fields below to generate a starter Dockerfile for containerizing your application."],
    ["tool_editorconfig_generator",".editorconfig Generator","Generate an .editorconfig file to keep coding styles consistent across editors and IDEs."],
    ["tool_emoji_picker","Emoji Picker","Browse, search, and copy emojis. Click any emoji to copy it to clipboard."],
    ["tool_encoding_detector","Text Encoding Detector","Analyze text encoding, view byte representation, and convert between encodings."],
    ["tool_env_generator",".env Example Generator","Turn a real .env file into a safe .env.example, or build a new environment file from scratch."],
    ["tool_escape","Escape / Unescape","Escape or unescape strings for use in JSON, HTML, URLs, SQL, and more."],
    ["tool_exif_remover","Remove EXIF Data","Remove EXIF metadata - including GPS location - from a photo before sharing it."],
    ["tool_favicon_generator","Favicon Generator","Turn any image into a complete favicon set - a multi-size favicon.ico plus PNG icons for modern browsers and mobile."],
    ["tool_find_replace","Find and Replace","Search for text in your content and replace it with something else. Supports case-insensitive matching, whole-word..."],
    ["tool_font_preview","Font Preview","Preview popular web-safe and Google Fonts with custom text and sizes."],
    ["tool_gif_add_text","Add Text to GIF","Add a text caption to every frame of an animated GIF, then download the result."],
    ["tool_gif_maker","GIF Maker","Turn a set of images into an animated GIF. Reorder the frames and set the speed, then download."],
    ["tool_gif_speed","GIF Speed & Reverse","Speed up or slow down an animated GIF, play it in reverse, or both."],
    ["tool_gif_to_frames","GIF to Frames","Split an animated GIF into its individual frames and download them as PNG images."],
    ["tool_github_readme","README Generator","Generate a professional README.md file for your GitHub project."],
    ["tool_gitignore_generator",".gitignore Generator","Select the technologies, languages, and tools used in your project to generate a combined .gitignore file."],
    ["tool_hash","Hash Generator","Generate MD5, SHA-1, SHA-256, SHA-384, and SHA-512 hashes from text."],
    ["tool_hmac_generator","HMAC Generator","Generate keyed-hash message authentication codes (HMAC) using SHA-1, SHA-256, SHA-384, or SHA-512."],
    ["tool_hreflang_generator","Hreflang Tag Generator","Generate hreflang link tags to tell search engines which language and regional version of a page to serve."],
    ["tool_htaccess",".htaccess Generator","Generate common .htaccess rules for Apache web servers."],
    ["tool_html_entities","HTML Entities Encoder/Decoder","Encode special characters to HTML entities or decode HTML entities back to text."],
    ["tool_html_formatter","HTML Formatter","Format (beautify) or minify HTML code."],
    ["tool_html_markdown","HTML to Markdown Converter","Convert HTML to Markdown or Markdown to HTML, with live preview of the result."],
    ["tool_http_headers","HTTP Header Analyzer","Paste raw HTTP response headers to see them parsed, explained, and checked for important security headers."],
    ["tool_http_status","HTTP Status Codes","Searchable reference for all HTTP response status codes."],
    ["tool_image_blur","Blur Image","Apply a Gaussian blur to an image. Adjust the radius for a soft or heavy blur."],
    ["tool_image_border","Add Border to Image","Add a solid color border or frame around an image, with optional rounded corners."],
    ["tool_image_circle_crop","Circle Crop Image","Crop an image into a circle with a transparent background. Drag to pan and use the slider to zoom."],
    ["tool_image_color_picker","Image Color Picker","Upload an image and click anywhere on it to grab the exact color as HEX, RGB, and HSL."],
    ["tool_image_compress","Compress Image","Reduce the file size of an image. Compress to a target size in KB or pick a quality level."],
    ["tool_image_converter","Image Format Converter","Convert images between PNG, JPEG, WebP, and BMP formats."],
    ["tool_image_crop","Crop Image","Crop an image to any size. Drag on the picture to select an area, then download the result."],
    ["tool_image_exif","Image EXIF Metadata Viewer","Inspect the EXIF metadata stored in a photo - camera, lens, exposure, date, and GPS location."],
    ["tool_image_flip","Flip Image","Mirror an image horizontally or vertically, then download the flipped result."],
    ["tool_image_grayscale","Grayscale & Black and White Image","Convert a color photo to grayscale, pure black & white, or sepia tone."],
    ["tool_image_increase_size","Increase Image Size in KB","Pad an image file up to a target size in KB - useful for upload forms that require a minimum file size."],
    ["tool_image_join","Join Images","Combine multiple images into one by stacking them horizontally or vertically."],
    ["tool_image_palette","Color Palette from Image","Upload a photo and extract its dominant colors as a ready-to-use palette."],
    ["tool_image_pixelate","Pixelate Image","Apply a mosaic / pixelation effect to an image. Great for censoring details or retro art."],
    ["tool_image_resize","Resize Image","Resize an image by pixels, percentage, centimeters, millimeters, or inches."],
    ["tool_image_rotate","Rotate Image","Rotate an image by 90&deg; steps or any custom angle, then download the result."],
    ["tool_image_splitter","Image Splitter","Cut an image into an even grid of smaller pieces - great for Instagram grids and puzzles."],
    ["tool_image_text","Add Text to Image","Add a custom text caption to an image. Drag the text on the preview to position it exactly."],
    ["tool_image_to_pdf","Image to PDF Converter","Combine JPG, PNG, and WebP images into a single PDF document."],
    ["tool_image_to_text","Image to Text Converter (OCR)","Use OCR (optical character recognition) to pull the text out of a photo, screenshot, or scanned document."],
    ["tool_image_upscale","Image Upscaler","Upscale an image to 2&times;, 3&times;, or 4&times; its original size with smooth interpolation and optional sharpening."],
    ["tool_image_watermark","Watermark Image","Add a text or logo watermark to an image. Place it in a corner or tile it across the whole picture."],
    ["tool_js_formatter","JavaScript Formatter","Format (beautify) or minify JavaScript code."],
    ["tool_json_compare","JSON Compare","Compare two JSON objects and see the differences highlighted."],
    ["tool_json_csharp","JSON to C#","Generate C# classes from JSON data."],
    ["tool_json_csv","JSON to CSV Converter","Convert between JSON arrays and CSV format."],
    ["tool_json_formatter","JSON Formatter & Validator","Format, validate, and minify JSON data."],
    ["tool_json_go","JSON to Go","Generate Go struct definitions from JSON data."],
    ["tool_json_java","JSON to Java","Generate Java POJO classes from JSON data."],
    ["tool_json_path","JSON Path Evaluator","Evaluate JSONPath expressions against JSON data."],
    ["tool_json_python","JSON to Python","Generate Python dataclass definitions from JSON data."],
    ["tool_json_schema","JSON Schema Generator","Generate a JSON Schema from sample JSON data."],
    ["tool_json_tree","JSON Tree Viewer","Visualize JSON data as an interactive, collapsible tree with path navigation."],
    ["tool_json_ts","JSON to TypeScript","Generate TypeScript interfaces from JSON data."],
    ["tool_json_yaml","JSON to YAML Converter","Convert between JSON and YAML formats."],
    ["tool_jsonld_schema","JSON-LD Schema Generator","Generate Schema.org JSON-LD structured data to help search engines understand your content and enable rich results."],
    ["tool_jwt_decoder","JWT Decoder","Decode and inspect JSON Web Tokens."],
    ["tool_jwt_signer","JWT Signer","Build and sign HMAC-based JSON Web Tokens (JWT) directly in your browser."],
    ["tool_keypair_generator","Key Pair Generator","Generate RSA and Elliptic Curve key pairs in PEM format directly in your browser."],
    ["tool_license_generator","License Generator","Generate a ready-to-use LICENSE file for your project from a popular open source license."],
    ["tool_line_sort","Line Sort / Dedupe","Sort lines alphabetically, numerically, or randomly. Remove duplicates and empty lines."],
    ["tool_lorem_ipsum","Lorem Ipsum Generator","Generate placeholder text for your designs and layouts."],
    ["tool_markdown","Markdown Preview","Write Markdown and see a live preview side by side."],
    ["tool_markdown_table","Markdown Table Generator","Build a Markdown table with an interactive grid editor, set column alignment, and copy the generated code."],
    ["tool_meme_generator","Meme Generator","Add classic top and bottom captions to an image and download your meme."],
    ["tool_meta_generator","' + esc(title) + '","Generate HTML meta tags for SEO and social media (Open Graph, Twitter Cards)."],
    ["tool_mic_test","Microphone Test","Check that your microphone works: see a live volume meter and waveform."],
    ["tool_mime_types","MIME Type Lookup","Searchable reference for common MIME types by file extension."],
    ["tool_morse_code","Morse Code Translator","Convert plain text into International Morse code and decode Morse back into text. You can also play the Morse code as..."],
    ["tool_mp4_to_mp3","MP4 to MP3 Converter","Extract the audio track from an MP4 (or MOV, WebM, MKV) video and save it as MP3 or WAV."],
    ["tool_nato_phonetic","NATO Phonetic Alphabet","Spell out words and codes using the NATO phonetic alphabet, where each letter becomes a clear, unmistakable word like..."],
    ["tool_notepad","Online Notepad","A simple notepad that automatically saves as you type."],
    ["tool_number_base","Number Base Converter","Convert numbers between decimal, binary, octal, and hexadecimal."],
    ["tool_open_graph_preview","' + esc(title) + '","Preview how your page will look when shared on Facebook, Twitter/X, and LinkedIn."],
    ["tool_package_json","package.json Generator","Fill in the fields below to generate a valid package.json for your Node.js project."],
    ["tool_password","Password Generator","Generate secure random passwords with customizable options."],
    ["tool_password_strength","Password Strength Checker","Analyze the strength of a password as you type."],
    ["tool_percentage_calculator","Percentage Calculator","Four percentage calculators in one: percent of a number, what percent X is of Y, percentage change, and increasing or..."],
    ["tool_pixel_ruler","Pixel Ruler & Spacing Tool","Visualize pixel measurements, spacing scales, and common sizing references."],
    ["tool_placeholder_img","Placeholder Image Generator","Generate placeholder images with custom size, color, and text using Canvas."],
    ["tool_punycode","Punycode Converter","Convert internationalized domain names (IDN) to Punycode (xn-- form) and back, following RFC 3492."],
    ["tool_qr_decoder","QR Code Scanner / Decoder","Decode a QR code from a picture, or scan one live with your camera."],
    ["tool_qrcode","QR Code Generator","Generate QR codes for URLs, text, email, phone numbers, and more."],
    ["tool_query_string","Query String Converter","Convert a URL query string into a JSON object and back. Accepts a full URL or a bare query string, decodes values, and..."],
    ["tool_quoted_printable","Quoted-Printable Encode/Decode","Encode text to Quoted-Printable or decode it back, following the MIME rules from RFC 2045."],
    ["tool_random_number","Random Number Generator","Generate cryptographically strong random integers in any range, roll dice, flip coins, or pick random items from a list."],
    ["tool_regex","RegEx Tester","Test regular expressions against text with real-time matching and group capture."],
    ["tool_responsive_test","Responsive Breakpoint Tester","Test how a URL looks at different screen widths using common device breakpoints."],
    ["tool_robots_txt","robots.txt Generator","Generate a robots.txt file for your website to control search engine crawling."],
    ["tool_roman_numerals","Roman Numeral Converter","Convert numbers (1 to 3999) to Roman numerals and Roman numerals back to numbers."],
    ["tool_rot13","ROT13 and ROT47 Cipher","Apply the ROT13 or ROT47 cipher to your text. Both ciphers are their own inverse, so the same action both encodes and..."],
    ["tool_signature_pad","Signature Maker","Draw a signature with your mouse, finger, or pen - or type it in a script font - then download it as an image."],
    ["tool_sitemap_generator","Sitemap Generator","Paste a list of page URLs and generate a valid XML sitemap for search engines."],
    ["tool_slug","Slug Generator","Convert text into URL-friendly slugs for web pages, blog posts, and APIs."],
    ["tool_sql_formatter","SQL Formatter","Format (beautify) or minify SQL queries."],
    ["tool_sql_to_json","SQL to JSON Converter","Convert SQL CREATE TABLE statements and INSERT queries to JSON Schema or JSON data."],
    ["tool_string_inspector","String Inspector","Analyze text: character count, word count, line count, character frequency, and more."],
    ["tool_subnet_calculator","IP Subnet Calculator","Enter an IPv4 address and CIDR prefix to calculate the network address, broadcast address, usable host range, and..."],
    ["tool_svg_blob","SVG Blob Generator","Generate smooth, randomized blob shapes as SVG paths for backgrounds, avatars, and decorative design elements."],
    ["tool_svg_optimizer","SVG Optimizer","Paste your SVG code below to remove comments, metadata, editor namespaces, and unnecessary whitespace."],
    ["tool_svg_pattern","SVG Pattern Generator","Generate seamless, repeatable SVG background patterns and copy them as SVG code or a ready-to-use CSS data URI."],
    ["tool_svg_to_datauri","SVG to Data URI","Turn SVG markup into a compact data URI you can embed directly in CSS or HTML with no extra HTTP request."],
    ["tool_svg_to_png","SVG to PNG Converter","Paste SVG code or upload an SVG file, choose a size, and download a rasterized PNG image."],
    ["tool_svg_viewer","SVG Preview & Optimizer","Preview SVG code, view stats, and optimize by removing unnecessary attributes."],
    ["tool_svg_wave","SVG Wave Generator","Generate smooth wave shapes in SVG to use as section dividers and decorative separators between page sections."],
    ["tool_table_generator","HTML Table Generator","Generate HTML table code with custom rows, columns, and styling options."],
    ["tool_text_binary","Text to Binary","Encode text into binary, hexadecimal, or decimal ASCII codes, and decode it back again. Choose a conversion mode and..."],
    ["tool_text_shadow","CSS Text Shadow Generator","Create CSS text-shadow effects with live preview."],
    ["tool_text_to_html","Text to HTML Converter","Convert plain text to HTML with automatic paragraph, link, and list detection."],
    ["tool_text_to_speech","Text to Speech","Type or paste text and have your browser read it aloud. Choose a voice and adjust speed, pitch, and volume. Everything..."],
    ["tool_timestamp","Unix Timestamp Converter","Convert between Unix timestamps and human-readable dates."],
    ["tool_timezone_converter","Time Zone Converter","Convert a date and time between any two time zones, and see the same moment around the world."],
    ["tool_token_generator","Token Generator","Generate cryptographically secure random tokens, API keys, PINs, and UUIDs in your browser."],
    ["tool_unit_converter","Unit Converter","Convert between units of length, weight, temperature, data storage, area, and speed."],
    ["tool_url_encoder","URL Encode/Decode","Encode special characters for use in URLs, or decode URL-encoded strings."],
    ["tool_url_parser","URL Parser","Parse a URL into its components: protocol, host, port, path, query parameters, and fragment."],
    ["tool_user_agent","User Agent Parser","Parse a user-agent string to identify the browser, operating system, rendering engine, and device type."],
    ["tool_utm_builder","UTM Link Builder","Add UTM tracking parameters to any URL so you can measure marketing campaigns in your analytics."],
    ["tool_uuid","UUID Generator","Generate random UUIDs (Universally Unique Identifiers) / GUIDs."],
    ["tool_voice_recorder","Voice Recorder","Record your voice with the microphone, listen to it, and download it as an audio file."],
    ["tool_webcam_test","Webcam Test","Check that your webcam works: see a live preview, resolution, and frame rate."],
    ["tool_whitespace_cleaner","Whitespace Cleaner","Remove extra spaces, blank lines, tabs, and line breaks from text. Pick the operations you need and the cleaned result..."],
    ["tool_word_counter","Word Counter","Count words, characters, sentences, paragraphs, and estimate reading time."],
    ["tool_xml_formatter","XML Formatter","Format (beautify) or minify XML code. Also validates XML structure."],
    ["tool_xml_json","XML to JSON Converter","Convert XML to JSON and JSON back to XML. Attributes are stored as \"@\" keys and text content as \"#text\"."],
    ["tool_yaml_formatter","YAML Formatter & Validator","Validate YAML as you type, re-indent it with your preferred indentation, sort keys, and view it as JSON."]
  ];

  /* ── styles (injected once) ────────────────────────────────────────────── */
  var CSS = [
    // text-align is set explicitly: host pages like the homepage bands centre their
    // content, and the unit must not inherit that
    // text-align is set explicitly: host pages like the homepage bands centre their
    // content, and the unit must not inherit that
    '.wts{position:relative;display:block;overflow:hidden;box-sizing:border-box;text-align:left;',
    'background:#fff;border:1px solid #ddd;border-radius:5px;text-decoration:none;color:#282A35;',
    "font-family:'Source Sans Pro',sans-serif;transition:border-color .15s ease,box-shadow .15s ease}",
    '.wts:hover{border-color:#04AA6D;box-shadow:0 2px 10px rgba(0,0,0,.08)}',
    '.wts *{box-sizing:border-box}',
    '.wts-shot{display:block;width:100%;background:#f1f1f1;overflow:hidden;position:relative;z-index:1}',
    '.wts-shot img{display:block;width:100%;height:100%;object-fit:cover;object-position:top center}',
    '.wts-body{display:flex;flex-direction:column;gap:4px;flex:0 0 auto;position:relative;z-index:1}',
    /* the three column formats: screenshot absorbs whatever the copy does not use,
       so a short tagline never leaves a gap and a long one never overflows */
    '.wts-square,.wts-wide,.wts-sky{display:flex;flex-direction:column}',
    /* 300x300 takes the wide capture, so its shot is 8:5 - the source lands
       uncropped and the rest of the card is copy */
    '.wts-square .wts-shot{flex:0 0 auto;height:auto;aspect-ratio:8/5}',
    '.wts-square .wts-body{flex:1 1 auto;min-height:0}',
    /* rail formats: the shot is exactly square, so the square capture lands 1:1 with
       no side crop, and every pixel left over goes to the copy */
    '.wts-wide .wts-shot,.wts-sky .wts-shot{flex:0 0 auto;height:auto;aspect-ratio:1/1}',
    '.wts-wide .wts-body,.wts-sky .wts-body{flex:1 1 auto;min-height:0}',
    '.wts-eyebrow{color:#04AA6D;font-weight:700;letter-spacing:.10em;text-transform:uppercase;line-height:1;align-self:flex-start}',
    '.wts-title{font-weight:700;line-height:1.32;margin:0;padding-bottom:3px;flex:0 0 auto;',
      'color:#282A35;overflow:hidden;'+
      'display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}',
    '.wts-desc{color:#757575;line-height:1.4;margin:0;padding-bottom:3px;overflow:hidden;',
      'display:-webkit-box;-webkit-box-orient:vertical}',
    '.wts-fade{transition:opacity .35s ease}',
    '.wts-fade.wts-out{opacity:0}',

    /* hero — full width x 350 */
    '.wts-hero{width:100%;height:350px;display:flex;flex-direction:row-reverse}',
    /* inset the capture so it reads as a framed screenshot instead of running flush
       into the card's right border */
    /* width is derived from the height, so the shot stays exactly 1:1 whatever the
       card is wide and the square capture lands uncropped. Padding is symmetric or
       the image inside the box would not be square. The copy column takes the rest. */
    '.wts-hero .wts-shot{height:100%;aspect-ratio:1/1;width:auto;flex:none;background:#fff;padding:24px}',
    '.wts-hero .wts-shot img{border:1px solid #e4e4e4;border-radius:6px}',
    // landscape variant: 8:5 box for the 1200x750 capture, still uncropped
    // 8:5 box for the 1200x750 capture. Sized from the WIDTH, not the height:
    // driving it off the height made the art 557px wide and left the copy 178px.
    '.wts-hero--wide .wts-shot{aspect-ratio:8/5;width:52%;height:auto;max-height:100%;align-self:center}',
    '.wts-hero .wts-body{flex:1;justify-content:center;padding:32px;gap:10px}',
    '.wts-hero .wts-eyebrow{font-size:13px}',
    '.wts-hero .wts-title{font-size:30px}',
    '.wts-hero .wts-desc{font-size:16px;-webkit-line-clamp:3;max-width:46ch}',

    /* square — 300x300 */
    '.wts-square{width:300px;height:300px;max-width:100%}',
    // tool captures sat flush to the card edges and read as cramped - float them on
    // a white mat instead. contain (not cover) so the inset never reintroduces a crop.
    '.wts-square .wts-shot,.wts-wide .wts-shot,.wts-sky .wts-shot{background:#fff;padding:12px 12px 0}',
    '.wts-square .wts-shot img,.wts-wide .wts-shot img,.wts-sky .wts-shot img{',
      'object-fit:contain;object-position:top center;border:1px solid #eee;border-radius:4px}',
    'body.darkpagetheme .wts-square .wts-shot,body.darkpagetheme .wts-wide .wts-shot,',
      'body.darkpagetheme .wts-sky .wts-shot{background:#1d2a35}',
    'body.darkpagetheme .wts-square .wts-shot img,body.darkpagetheme .wts-wide .wts-shot img,',
      'body.darkpagetheme .wts-sky .wts-shot img{border-color:#3a4a5a}',
    // Cap the art so a two-line heading plus the button always clear the card.
    // The copy no longer flex-shrinks, so the art is what has to give.
    '.wts-square .wts-shot{min-height:0;max-height:150px}',
    '.wts-wide .wts-shot{max-height:130px}',
    '.wts-sky .wts-shot{max-height:112px}',
    '.wts-square .wts-body{padding:12px 14px;gap:5px}',
    '.wts-square .wts-eyebrow{font-size:10px}',
    '.wts-square .wts-title{font-size:17px}',
    '.wts-square .wts-desc{font-size:13px;-webkit-line-clamp:2}',

    /* wide skyscraper — 160x300 */
    '.wts-wide{width:160px;max-width:100%;height:300px}',
    '.wts-wide .wts-body{padding:18px 10px 10px;gap:4px}',
    '.wts-wide .wts-eyebrow{font-size:9px}',
    '.wts-wide .wts-title{font-size:14px}',
    '.wts-wide .wts-desc{font-size:11.5px;-webkit-line-clamp:6}',

    /* skyscraper — 120x300 */
    '.wts-sky{width:120px;max-width:100%;height:300px}',
    '.wts-sky .wts-body{padding:16px 8px 8px;gap:3px}',
    '.wts-sky .wts-eyebrow{font-size:8px}',
    '.wts-sky .wts-title{font-size:12.5px}',
    '.wts-sky .wts-desc{font-size:10.5px;-webkit-line-clamp:7}',

    /* ── promo variant ───────────────────────────────────────────────────────
       Only the practice / projects slides take the share-card look (og-card.php):
       #282A35 ground, green rule down the left, angled W3 mark. Tool slides keep
       the light card. */
    '.wts--promo{background:#282A35;border-color:#282A35;color:#fff}',
    '.wts--promo:hover{border-color:#04AA6D;box-shadow:0 4px 16px rgba(0,0,0,.28)}',
    '.wts--promo::before{content:"";position:absolute;left:0;top:0;bottom:0;background:#04AA6D;z-index:3}',
    '.wts--promo::after{content:"";position:absolute;right:-5%;bottom:-10%;width:32%;height:44%;',
      'background-color:#3a5a4a;transform:rotate(-18deg);z-index:0;pointer-events:none;',
      '-webkit-mask:url(/safari-pinned-tab.svg) center/contain no-repeat;',
      'mask:url(/safari-pinned-tab.svg) center/contain no-repeat}',
    '.wts--promo.wts-hero::before{width:10px}',
    '.wts--promo.wts-square::before{width:7px}',
    '.wts--promo.wts-wide::before,.wts--promo.wts-sky::before{width:5px}',
    /* kicker chip above the art, modelled on the practice hero's WEEKLY PROBLEM label */
    '.wts-header{position:relative;z-index:2;align-self:flex-start;display:inline-block;',
      'background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.10);color:#F59E0B;',
      'font-weight:700;text-transform:uppercase;letter-spacing:.06em;border-radius:999px;white-space:nowrap}',
    '.wts--promo.wts-square .wts-header,.wts--promo.wts-wide .wts-header,.wts--promo.wts-sky .wts-header{',
      'margin:12px 12px 0}',
    '.wts--promo.wts-square .wts-header{font-size:10px;padding:5px 10px}',
    '.wts--promo.wts-wide .wts-header{font-size:9px;padding:4px 8px}',
    '.wts--promo.wts-sky .wts-header{font-size:8px;padding:4px 7px;letter-spacing:.04em}',
    /* the hero is a row, so float the chip over the top-left instead of in flow */
    '.wts--promo.wts-hero .wts-header{position:absolute;top:22px;left:40px;font-size:11px;padding:5px 12px}',
    '.wts--promo.wts-hero .wts-body{padding-top:56px}',
    '.wts-meta{position:relative;z-index:2;color:#fff;font-weight:700;opacity:.85;white-space:nowrap}',
    '.wts--promo.wts-square .wts-meta,.wts--promo.wts-wide .wts-meta,.wts--promo.wts-sky .wts-meta{',
      'display:block;margin:8px 14px 0}',
    '.wts--promo.wts-square .wts-meta{font-size:12px}',
    '.wts--promo.wts-wide .wts-meta{font-size:11px}',
    '.wts--promo.wts-sky .wts-meta{font-size:10px;margin:8px 8px 0}',
    /* hero is a row, so lay it out as a grid: copy on the left spanning both rows,
       art top-right with the countdown directly beneath it */
    // rows: the art row flexes, the countdown row is content-sized. align-content
    // cannot centre here because .wts-body spans both rows and sets their height,
    // so the art centres within its own row instead.
    '.wts--promo.wts-hero{display:grid;grid-template-columns:1fr 54%;grid-template-rows:1fr auto;',
      'align-items:center}',
    '.wts--promo.wts-hero .wts-body{grid-column:1;grid-row:1}',
    // width:100% so the art fills its grid cell; width:auto sized it to the image's
    // intrinsic width, which collapses to a quarter of the card before load
    '.wts--promo.wts-hero .wts-shot{grid-column:2;grid-row:1;width:100%;height:auto;min-height:0;',
      'aspect-ratio:auto;max-height:none;padding:0 30px 0 0;align-self:center}',
    // fill the art column rather than sitting at the image's natural size, which
    // rendered the code panel small against a large empty card
    // cap the art so a tall capture (the project preview is 1000x816) still clears
    // the card's 350px height once the grid has centred it
    '.wts--promo.wts-hero .wts-shot img{width:100%;height:auto;max-height:246px;',
      'object-fit:contain;object-position:center}',
    '.wts--promo-practice.wts-hero .wts-shot img{max-height:210px}',
    // hero only: the countdown reads better beneath the copy than under the art
    '.wts--promo.wts-hero .wts-meta{grid-column:1;grid-row:2;font-size:18px;',
      'margin:0 0 30px 40px;text-align:left;align-self:start}',
    /* the promo card carries a kicker and a countdown on top of the usual copy, so the
       art takes a fixed modest height and the copy clamps tighter than a tool slide */
    '.wts--promo.wts-square .wts-shot{height:142px;min-height:0;aspect-ratio:auto;flex:0 0 auto}',
    '.wts--promo.wts-wide .wts-shot{height:112px;min-height:0;aspect-ratio:auto;flex:0 0 auto}',
    '.wts--promo.wts-sky .wts-shot{height:96px;min-height:0;aspect-ratio:auto;flex:0 0 auto}',
    '.wts--promo.wts-square .wts-desc{-webkit-line-clamp:3}',
    '.wts--promo.wts-wide .wts-desc{-webkit-line-clamp:4}',
    '.wts--promo.wts-sky .wts-desc{-webkit-line-clamp:4}',
    '.wts--promo.wts-hero .wts-title{font-size:28px}',
    '.wts--promo.wts-hero .wts-desc{-webkit-line-clamp:2}',
    '.wts--promo.wts-hero .wts-body{padding:48px 18px 10px 40px}',
    /* the project card has no kicker chip and no countdown, so its art takes the
       space those would have used */
    '.wts--promo-project.wts-square .wts-shot{height:148px}',
    '.wts--promo-project.wts-wide .wts-shot{height:110px}',
    '.wts--promo-project.wts-sky .wts-shot{height:100px}',
    '.wts--promo-project.wts-hero .wts-shot{padding:0 30px 0 0}',
    '.wts--promo-project.wts-square .wts-desc{-webkit-line-clamp:2}',
    '.wts--promo-project.wts-wide .wts-desc{-webkit-line-clamp:3}',
    '.wts--promo-project.wts-sky .wts-desc{-webkit-line-clamp:3}',
    '.wts--promo .wts-title{color:#fff}',
    '.wts--promo .wts-desc{color:#aab4c0}',
    '.wts--promo .wts-shot{background:transparent}',
    /* the art is a panel on the card's own ground - contain it so it is never cropped
       and never reads as a box inside a box */
    // the tool mat's light border reads as a stray box on the promo card's own ground
    '.wts--promo .wts-shot img{object-fit:contain;border:0;border-radius:6px}',
    '.wts--promo.wts-hero .wts-shot img{border:0;border-radius:8px}',
    '.wts--promo.wts-hero .wts-body{padding:34px 28px 34px 40px;gap:11px}',
    '.wts--promo.wts-hero .wts-title{font-size:34px;letter-spacing:-.01em}',
    '.wts--promo.wts-hero .wts-desc{max-width:52ch}',
    '.wts--promo.wts-square .wts-shot,.wts--promo.wts-wide .wts-shot,.wts--promo.wts-sky .wts-shot{padding:14px 14px 0}',
    'body.darkpagetheme .wts--promo{background:#222430;border-color:#222430}',
    /* promo cards run less copy than a tool slide, so spend the spare room on padding */
    '.wts--promo.wts-square .wts-body{padding:14px 18px 18px;gap:6px}',
    '.wts--promo.wts-wide .wts-body{padding:12px 14px 16px;gap:5px}',
    '.wts--promo.wts-sky .wts-body{padding:10px 12px 14px;gap:4px}',
    '.wts--promo.wts-square .wts-shot,.wts--promo.wts-wide .wts-shot,.wts--promo.wts-sky .wts-shot{padding:16px 16px 0}',
    '.wts--promo.wts-sky .wts-shot{padding:12px 11px 0}',
    '.wts--promo.wts-square .wts-header{margin:14px 18px 0}',
    '.wts--promo.wts-wide .wts-header{margin:12px 14px 0}',
    '.wts--promo.wts-sky .wts-header{margin:10px 11px 0}',
    '.wts--promo.wts-square .wts-meta{margin:10px 18px 0}',
    '.wts--promo.wts-wide .wts-meta{margin:9px 14px 0}',
    '.wts--promo.wts-sky .wts-meta{margin:8px 11px 0}',
    /* ── project promo: the light mint surface from projects/inc_project_hero.inc,
       not the dark share card, so it reads as the projects section it links to ── */
    '.wts--promo-project{color:#282A35;border-color:#e5e7eb;',
      'background:radial-gradient(circle at 18% 12%,rgba(4,170,109,.10),transparent 45%),',
      'radial-gradient(circle at 92% 88%,rgba(4,170,109,.06),transparent 50%),',
      'linear-gradient(180deg,#fbfdfc 0%,#f2f7f4 100%);background-color:#fbfdfc}',
    '.wts--promo-project .wts-title{color:#282A35}',
    '.wts--promo-project .wts-desc{color:#5a6470}',
    '.wts--promo-project .wts-eyebrow{color:#04AA6D}',
    '.wts--promo-project .wts-meta{color:#282A35}',
    // the W3 mark reads as a smudge on a light ground - drop it to a faint mint
    '.wts--promo-project::after{background-color:#D9EEE1;opacity:.85}',

    /* ── narrow formats: heading + button only ────────────────────────────────
       300x300 and the two skyscrapers drop the eyebrow and the description and end on a
       button, so the card reads as image / heading / action. The hero keeps the fuller
       layout, so the button and these overrides are scoped away from it. */
    '.wts-square .wts-eyebrow,.wts-wide .wts-eyebrow,.wts-sky .wts-eyebrow,',
      '.wts-square .wts-desc,.wts-wide .wts-desc,.wts-sky .wts-desc{display:none}',
    '.wts-hero .wts-cta{display:none}',
    /* W3Schools mark, like the login promo. Only the two skyscrapers show it - they
       have the vertical room to spare and it puts the empty top strip to work. */
    '.wts-logo{display:none}',
    /* 300x300 tool cards set the mark beside the heading rather than above the art -
       the square has the horizontal room the skyscrapers do not. Grid, so the pair can
       centre as a unit while the button still spans the full width beneath. */
    '.wts-logo-inline{display:none}',
    /* optional sub-headline under the heading in the narrow formats (the hero has the
       real description instead, so this never shows there) */
    '.wts-sub{display:block;text-align:center;line-height:1.45;margin:0;flex:0 0 auto;color:#5a6470;',
      'overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;',
      'padding-bottom:3px}',
    '.wts--promo .wts-sub{color:#aab4c0}',
    '.wts--promo-project .wts-sub{color:#5a6470}',
    '.wts-square .wts-sub{font-size:13.5px;margin-top:2px}',
    '.wts-wide .wts-sub{font-size:11.5px;margin-top:2px}',
    '.wts-sky .wts-sub{font-size:10.5px;margin-top:2px}',
    '.wts-square:not(.wts--promo) .wts-logo-inline{display:block;line-height:0}',
    '.wts-square:not(.wts--promo) .wts-logo-inline img{height:30px;width:auto;border:0;',
      'border-radius:0;object-fit:contain}',
    '.wts-square:not(.wts--promo) .wts-body{display:grid;grid-template-columns:auto minmax(0,1fr);',
      'grid-template-rows:auto 1fr;column-gap:10px;align-items:center}',
    '.wts-square:not(.wts--promo) .wts-logo-inline{grid-column:1;grid-row:1}',
    '.wts-square:not(.wts--promo) .wts-title{grid-column:2;grid-row:1;text-align:left}',
    '.wts-square:not(.wts--promo) .wts-cta{grid-column:1/3;grid-row:2;align-self:end}',
    'body.darkpagetheme .wts-square .wts-logo-inline img{filter:brightness(0) invert(1);opacity:.92}',
    '.wts-wide .wts-logo,.wts-sky .wts-logo{display:block;position:relative;z-index:2;text-align:center}',
    '.wts-wide .wts-logo img,.wts-sky .wts-logo img{display:inline-block;width:auto;height:auto;',
      'object-fit:contain;border:0;border-radius:0}',
    '.wts-wide .wts-logo{margin:12px 0 2px}',
    '.wts-wide .wts-logo img{height:26px}',
    '.wts-sky .wts-logo{margin:10px 0 2px}',
    '.wts-sky .wts-logo img{height:22px}',
    // the mark is dark-on-light; invert it on the dark promo surface
    '.wts--promo .wts-logo img{filter:brightness(0) invert(1);opacity:.92}',
    '.wts--promo-project .wts-logo img{filter:none;opacity:1}',
    'body.darkpagetheme .wts-wide .wts-logo img,body.darkpagetheme .wts-sky .wts-logo img{',
      'filter:brightness(0) invert(1);opacity:.92}',
    // practice moves its kicker down to become the heading, so hide the top chip here
    '.wts-square .wts-header,.wts-wide .wts-header,.wts-sky .wts-header{display:none}',
    // bigger headings now that the copy is gone
    // headings centre with the button; the countdown sits in the same stack so it
    // centres too, or it would read as misaligned between them
    '.wts-square .wts-title,.wts-wide .wts-title,.wts-sky .wts-title,',
      '.wts-square .wts-meta,.wts-wide .wts-meta,.wts-sky .wts-meta{text-align:center}',
    '.wts-square .wts-title{font-size:21px;-webkit-line-clamp:2}',
    '.wts-wide .wts-title{font-size:16px;-webkit-line-clamp:3}',
    '.wts-sky .wts-title{font-size:13.5px;-webkit-line-clamp:3}',
    // the body becomes heading -> (countdown) -> button, pinned to the bottom
    '.wts-square .wts-body,.wts-wide .wts-body,.wts-sky .wts-body{justify-content:flex-start}',
    // button modelled on the sign-in CTA: full width, solid green, bold
    '.wts-cta{display:block;width:100%;box-sizing:border-box;margin-top:auto;text-align:center;',
      'background:#04AA6D;color:#fff;font-weight:700;border-radius:5px;line-height:1.2;',
      'white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.wts:hover .wts-cta{background:#059862}',
    '.wts-square .wts-cta{font-size:15px;padding:11px 12px}',
    '.wts-wide .wts-cta{font-size:12.5px;padding:9px 8px}',
    '.wts-sky .wts-cta{font-size:11px;padding:8px 6px}',

    /* dark mode — matches the tools template surfaces */
    'body.darkpagetheme .wts{background:#1d2a35;border-color:#3a4a5a;color:#ddd}',
    'body.darkpagetheme .wts-title{color:#ddd}',
    'body.darkpagetheme .wts-desc{color:#aab}',
    'body.darkpagetheme .wts-shot{background:#121f2b}',
    /* the hero shot's padding is card-coloured, not shot-coloured, so the capture
       floats on the card rather than sitting in a grey well */
    'body.darkpagetheme .wts-hero .wts-shot{background:#1d2a35}',
    'body.darkpagetheme .wts-hero .wts-shot img{border-color:#3a4a5a}',

    /* hero stacks on narrow screens */
    '@media (max-width:600px){',
    '.wts-hero{flex-direction:column;height:auto}',
    '.wts-hero .wts-shot{width:100%;height:170px;aspect-ratio:auto;padding:14px 14px 0}',
    '.wts-hero .wts-body{padding:18px}',
    '.wts-hero .wts-title{font-size:22px}',
    '.wts-hero .wts-desc{font-size:14px;-webkit-line-clamp:2}',
    '}',
    '@media (prefers-reduced-motion:reduce){.wts-fade{transition:none}}'
  ].join('');

  function injectCss() {
    if (document.getElementById('wts-css')) return;
    var s = document.createElement('style');
    s.id = 'wts-css';
    s.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(s);
  }

  /* ── rendering ─────────────────────────────────────────────────────────── */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  var FORMATS = { hero: 1, square: 1, wide: 1, sky: 1 };

  /* format:"auto" tracks the sidebar slot's existing <source media> breakpoints in
     footer.inc / inc_footer.inc, so the unit keeps the rail's footprint at every width. */
  var BREAKS = [[990, 'square'], [1260, 'sky'], [1700, 'wide']];
  function autoFormat() {
    var w = window.innerWidth || document.documentElement.clientWidth;
    for (var i = 0; i < BREAKS.length; i++) if (w <= BREAKS[i][0]) return BREAKS[i][1];
    return 'square';
  }

  /* Which capture each format wants, by the shape of its shot box:
       hero    ~330x348 (1:1)   square      square  ~298x150 (2:1)   wide
       wide    ~158x160 (1:1)   square      sky     ~118x160 (3:4)   square
     The square captures are shot at a mobile viewport, so they are tall and full of
     UI; the wide ones are the desktop layout. Picking the nearer aspect keeps
     object-fit:cover from throwing away half the screenshot. */
  var SHOT_FOR = { hero: 'square', square: 'wide', wide: 'square', sky: 'square' };

  /* The hero is the one format whose width varies a lot - 735px on the showcase page,
     980px in a homepage band, less in a narrow column. Above this width there is room
     for the landscape capture; below it the square one keeps the copy readable. */
  var HERO_WIDE_MIN = 700;
  function shotFor(fmt, el) {
    if (fmt !== 'hero') return SHOT_FOR[fmt] || 'wide';
    var w = el ? el.getBoundingClientRect().width : 0;
    if (!w && el && el.parentElement) w = el.parentElement.getBoundingClientRect().width;
    return w >= HERO_WIDE_MIN ? 'wide' : 'square';
  }

  /* Tool entries are compact tuples; promo slides are objects. Normalise both to one
     shape so the render path does not care which it is holding. */
  function toSlide(t) {
    if (t && t.href) return t;
    return {
      slug:  t[0],
      title: t[1],
      desc:  t[2],
      href:  LINK + t[0] + '.php',
      eyebrow: 'W3Schools Tools',
      ga: 'ga-tool-' + t[0].replace(/^tool_/, '').replace(/_/g, '-')
    };
  }

  function markup(slide, fmt, variant) {
    var shot = SHOTS + slide.slug + '_' + (variant || SHOT_FOR[fmt] || 'wide');
    // The narrow formats drop the eyebrow and the description and carry a button
    // instead; the hero keeps the fuller layout.
    var rail = (fmt !== 'hero');
    var title = (rail && slide.railTitle) ? slide.railTitle : slide.title;
    var cta = slide.cta || 'Open Tool';
    // Only WebP is shipped per tool. The <img> needs some src for the handful of
    // browsers without WebP, so every unit points at one shared PNG rather than
    // doubling the asset count for a fallback almost nobody takes.
    var webp = (rail && slide.railArt) ? slide.railArt : shot + '.webp';
    var fallback = (rail && slide.railArtFallback) ? slide.railArtFallback : FALLBACK;
    return '<span class="wts-logo" aria-hidden="true">' +
             '<img src="/images/w3schools_logo_200.png" alt="" loading="lazy" decoding="async">' +
           '</span>' +
           (slide.header ? '<span class="wts-header">' + esc(slide.header) + '</span>' : '') +
           '<span class="wts-shot">' +
             '<picture>' +
               '<source srcset="' + webp + '" type="image/webp">' +
               '<img src="' + fallback + '" alt="" loading="lazy" decoding="async">' +
             '</picture>' +
           '</span>' +
           (slide.meta ? '<span class="wts-meta">' + esc(slide.meta) + '</span>' : '') +
           '<span class="wts-body">' +
             '<span class="wts-eyebrow">' + esc(slide.eyebrow || 'W3Schools Tools') + '</span>' +
             '<span class="wts-logo-inline" aria-hidden="true">' +
               '<img src="/images/w3schools_logo_200.png" alt="" loading="lazy" decoding="async">' +
             '</span>' +
             '<span class="wts-title">' + esc(title) + '</span>' +
             (rail && slide.railSub ? '<span class="wts-sub">' + esc(slide.railSub) + '</span>' : '') +
             '<span class="wts-desc">' + esc(slide.desc) + '</span>' +
             '<span class="wts-cta">' + esc(cta) + '</span>' +
           '</span>';
  }

  function apply(el, tool, fmt) {
    var slide = toSlide(tool);
    el.href = slide.href;
    el.target = '_blank';
    el.rel = 'noopener';
    el.setAttribute('aria-label', slide.title + ' - W3Schools (opens in a new tab)');
    var variant = shotFor(fmt, el);
    el.innerHTML = markup(slide, fmt, variant);
    // A landscape capture needs a landscape shot box, or it would letterbox. Promos are
    // exempt: they ship one art file for both variants and lay the hero out as a grid,
    // so the wide rule's width:52% would fight the grid column.
    el.classList.toggle('wts-hero--wide',
      fmt === 'hero' && variant === 'wide' && !slide.promo);

    /* Analytics. The hero is a featured placement; the fixed-size units live in the
       right rail. The second class names what was clicked and is refreshed on every
       rotation and on an auto re-format, so a click is attributed to what was shown. */
    el.classList.remove('ga-featured', 'ga-right');
    el.classList.add(fmt === 'hero' ? 'ga-featured' : 'ga-right');
    for (var c = el.classList.length - 1; c >= 0; c--) {
      var cl = el.classList[c];
      if (cl.indexOf('ga-tool-') === 0 || cl.indexOf('ga-practice-') === 0 ||
          cl.indexOf('ga-project-') === 0) el.classList.remove(cl);
    }
    el.classList.add(slide.ga);
    // promo slides carry the share-card surface; tool slides keep the light card
    el.classList.remove('wts--promo', 'wts--promo-practice', 'wts--promo-project');
    if (slide.promo) {
      el.classList.add('wts--promo');
      if (slide.kind) el.classList.add('wts--promo-' + slide.kind);
    }
  }

  /* ── promo slides ───────────────────────────────────────── */
  /* Two non-tool slides. Which one a page gets is decided by its subject folder:
     the front-end tutorials point at the beginner HTML project, everything else at
     the weekly practice problem. */
  var PROMOS = {
    practice: {
      shot: 'promo_practice',
      header: 'Free Weekly Problem',
      // the code panel reads well large in the hero but turns to noise at 120px wide,
      // so the skyscrapers and the square get a device mockup instead
      railArt: '/images/img_mockup.webp',
      railArtFallback: '/images/img_mockup.png',
      railTitle: 'Free Weekly Problem',
      cta: 'Start Practicing',
      eyebrow: 'W3Schools Practice',
      title: 'Weekly Practice Problem',
      desc: 'A new coding challenge every week. Solve it in your language of choice and earn XP.',
      href: '/practice/index.php',
      ga: 'ga-practice-weekly'
    },
    project: {
      shot: 'promo_project',
      railTitle: 'Build a Project',
      railSub: 'Step-by-step projects in browser',
      // the HTMLBIO001 browser preview is text-heavy and unreadable at rail widths;
      // the game template reads as a project at a glance
      railArt: '/projects/templates/GAME001/preview.webp',
      railArtFallback: '/projects/templates/GAME001/preview.png',
      cta: 'Start Project',
      eyebrow: 'W3Schools Projects',
      title: 'Build a Personal Page',
      desc: 'Build your first HTML project, step-by-step. No setup, everything runs in your browser.',
      href: '/projects/index.php',
      ga: 'ga-project-htmlbio001'
    }
  };

  var FRONTEND = { html: 1, css: 1, js: 1 };
  function promoKindForPage() {
    var seg = (location.pathname.split('/')[1] || '').toLowerCase();
    return FRONTEND[seg] ? 'project' : 'practice';
  }

  /* The weekly problem rotates on a date schedule, so its name cannot live in this
     file. Fetch it once per page and fill the card in when it lands; until then the
     generic copy above stands, so the slide is never blank or wrong. */
  var weeklyReq = null;
  function withWeekly(cb) {
    if (!weeklyReq) {
      weeklyReq = fetch('/practice/weekly_json.php')
        .then(function (r) { return r.json(); })
        .catch(function () { return null; });
    }
    weeklyReq.then(cb);
  }

  function promoSlide(kind) {
    var p = PROMOS[kind] || PROMOS.practice;
    return { slug: p.shot, title: p.title, desc: p.desc, href: p.href,
             eyebrow: p.eyebrow, header: p.header, railTitle: p.railTitle, cta: p.cta,
             railArt: p.railArt, railArtFallback: p.railArtFallback, railSub: p.railSub,
             ga: p.ga, promo: true, kind: kind };
  }

  /* ── mount ─────────────────────────────────────────────────────────────── */
  function mount(host, fmt, opts) {
    if (!host || !TOOLS.length) return null;
    var auto = (fmt === 'auto');
    fmt = auto ? autoFormat() : (FORMATS[fmt] ? fmt : 'square');
    opts = opts || {};
    injectCss();

    var a = document.createElement('a');
    // ga-featured / ga-right and the per-tool class are applied in apply(), which runs
    // on every rotation - setting them here would go stale on the first swap
    a.className = 'wts wts-' + fmt + ' wts-fade';
    if (opts.gaClass) a.classList.add(opts.gaClass);

    // Walk a shuffled order, not the table order - TOOLS is sorted by slug, so
    // stepping i+1 marched through the catalogue alphabetically. Shuffling per mount
    // also stops two units on the same page showing the same run of tools.
    // Every tool appears once before any repeats.
    var order = [], i;
    for (i = 0; i < TOOLS.length; i++) order.push(i);
    for (i = order.length - 1; i > 0; i--) {
      var r = Math.floor(Math.random() * (i + 1)), t = order[i];
      order[i] = order[r]; order[r] = t;
    }
    var p = 0;
    // opts.slide pins the unit to one slide (promo mounts) instead of the catalogue
    function current() { return opts.slide || TOOLS[order[p]]; }
    apply(a, current(), fmt);

    if (host.hasAttribute && host.hasAttribute('data-ws-tools-showcase')) {
      host.innerHTML = '';
      host.appendChild(a);
    } else {
      host.appendChild(a);
    }
    // width is only knowable once the unit is in the document, and the hero picks its
    // capture from that - so resolve it again now it can be measured
    if (fmt === 'hero') apply(a, current(), fmt);

    var paused = false, timer = null;
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;

    function next() {
      if (paused) return;
      p = (p + 1) % order.length;
      if (still) { apply(a, current(), fmt); return; }
      a.classList.add('wts-out');
      setTimeout(function () {
        apply(a, current(), fmt);
        a.classList.remove('wts-out');
      }, 350);
    }

    if (TOOLS.length > 1 && opts.rotate !== false) {
      timer = setInterval(next, opts.interval || INTERVAL);
      // don't swap the link out from under someone reading or tabbing to it
      a.addEventListener('mouseenter', function () { paused = true; });
      a.addEventListener('mouseleave', function () { paused = false; });
      a.addEventListener('focus', function () { paused = true; });
      a.addEventListener('blur', function () { paused = false; });
      document.addEventListener('visibilitychange', function () {
        paused = document.hidden;
      });
    }

    if (auto) {
      window.addEventListener('resize', function () {
        var f = autoFormat();
        if (f === fmt) return;
        a.classList.remove('wts-' + fmt);
        fmt = f;
        a.classList.add('wts-' + fmt);
        apply(a, current(), fmt);   // re-stamps ga-featured/ga-right for the new format
      });
    }

    return { el: a, fmt: function () { return fmt; },
             stop: function () { if (timer) clearInterval(timer); } };
  }

  function init() {
    var hosts = document.querySelectorAll('[data-ws-tools-showcase]');
    for (var i = 0; i < hosts.length; i++) {
      if (hosts[i].querySelector('.wts')) continue;
      var want = hosts[i].getAttribute('data-ws-tools-showcase') || '';
      var m = want.match(/^(hero|square|sky|wide|auto)-(practice|project|auto)$/);
      if (m) mountPromo(hosts[i], m[2], m[1]);
      else mount(hosts[i], want);
    }
  }

  /* Mount a single promo slide (no rotation). kind is 'practice', 'project', or
     'auto' to pick by subject folder. The practice card fills in the live problem
     name once /practice/weekly_json.php answers. */
  function mountPromo(host, kind, fmt, opts) {
    if (kind === 'auto' || !kind) kind = promoKindForPage();
    var slide = promoSlide(kind);
    var unit = mount(host, fmt, mergeOpts(opts, { rotate: false, slide: slide }));
    if (unit && kind === 'practice') {
      withWeekly(function (w) {
        if (!w || !w.ok || !w.name) return;
        slide.title = w.name;
        slide.desc = w.intro || slide.desc;
        if (w.daysLeft != null) {
          slide.meta = w.daysLeft + ' day' + (w.daysLeft === 1 ? '' : 's') + ' left';
        }
        apply(unit.el, slide, unit.fmt());
      });
    }
    return unit;
  }

  function mergeOpts(o, extra) {
    var out = {}, k;
    for (k in (o || {})) if (Object.prototype.hasOwnProperty.call(o, k)) out[k] = o[k];
    for (k in extra) out[k] = extra[k];
    return out;
  }

  window.WsToolsShowcase = {
    mount: mount, mountPromo: mountPromo, init: init,
    tools: TOOLS, promoKindForPage: promoKindForPage
  };

  if (document.readyState !== 'loading') init();
  else document.addEventListener('DOMContentLoaded', init);
})();
