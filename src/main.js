'use strict'
{
	// SP nav section
	const menuIcon = document.getElementById('menu-icon');
	const menuContent = document.getElementById('menu-content');
	const overlay = document.getElementById('overlay');
	const navBar = document.querySelectorAll('.nav-bar');
	const overlayItem = document.querySelectorAll('.overlay-item');

	function navAction() {
		overlay.classList.toggle('appear');
		menuContent.classList.toggle('appear');
		navBar.forEach(e => {
			e.classList.toggle('push')
		});;
	}

	menuIcon.addEventListener('click', () => {
		navAction();
	});

	overlayItem.forEach(e => {
		e.addEventListener('click', () => {
			navAction();
		});
	});

	// h2 typing effect
	const heroTitle = document.getElementById("hero-title");
	setTimeout(() => {
		function typing(el, sentence) {
			[...sentence].forEach((char, index) => {
				setTimeout(() => {
					document.querySelector(el).textContent += char;
				}, 100 * index);
			});
		}
		typing('.typing', "Creation of new value");
	}, 0);

	setTimeout(() => {
		heroTitle.classList.add('appear');
	}, "2800");

	// haguruma UI section
	const circle = document.getElementById('circle');
	let rotateValue = circle.style.transform;
	let rotateSum;

	console.log(rotateValue);

	// slick UI section
	$(function () {
		$(".slider")
			// 最初に表示するスライドにadd - animeクラスを付与
			// slick();より前に記述しないと動作しない点に注意
			.on("init", function () {
				$('.slick-slide[data-slick-index="0"]').addClass("add-anime");
			})
			.slick({
				vertical: false,
				autoplay: false,
				// autoplaySpeed: 2000,
				speed: 1000,
				dots: false,
				arrows: true,
				fade: true,
			})
			.on({
				// スライド移動前に
				beforeChange: function (event, slick, currentSlide, nextSlide) {

					// 次のスライドにadd-animeクラスを付与
					$(".slick-slide").eq(nextSlide).addClass("add-anime");
					// 今のスライドにremove-animeクラスを付与
					$(".slick-slide").eq(currentSlide).addClass("remove-anime");
				},
				// スライド移動後に
				afterChange: function () {
					// remove-animeクラスの要素の、remove-anime add-animeクラスを外す
					$(".remove-anime").removeClass(
						"remove-anime add-anime"
					);
				},
			});

		const prev = document.querySelector('.slick-prev');
		const next = document.querySelector('.slick-next');
		prev.addEventListener('click', () => {
			rotateSum = rotateValue + 'rotate(-90deg)';
			circle.style.transform = rotateSum;
			rotateValue = rotateSum;
		})

		next.addEventListener('click', () => {
			rotateSum = rotateValue + 'rotate(90deg)';
			circle.style.transform = rotateSum;
			rotateValue = rotateSum;
		})
	});

	// portfolio section scroll up UI
	window.addEventListener('scroll', function () {
		// スクロール量を取得
		const scroll = window.scrollY;
		// 画面の高さを取得
		const windowHeight = window.innerHeight;
		// すべての.boxを取得
		const boxes = document.querySelectorAll('.box');

		boxes.forEach(function (box) {
			// boxまでの高さを取得
			const distanceToBox = box.offsetTop;

			// 下記条件が成り立つときだけboxにis-activeクラスを付与する
			if (distanceToBox - scroll < windowHeight * 0.8) {
				box.classList.add('is-active');
			}
		});
	});

	// 自作サイト モーダル
	const siteModal = document.getElementById('site-modal');
	const modalOverlay = document.getElementById('modal-overlay');
	const modalClose = document.getElementById('modal-close');

	document.querySelectorAll('[data-modal="true"]').forEach(card => {
		card.addEventListener('click', (e) => {
			if (window.innerWidth >= 1024) return;
			e.preventDefault();
			document.getElementById('modal-title').textContent = card.dataset.title;
			document.getElementById('modal-description').textContent = card.dataset.description;
			const techDiv = document.getElementById('modal-tech');
			techDiv.innerHTML = '';
			card.dataset.tech.split(',').forEach(t => {
				const badge = document.createElement('span');
				badge.className = 'badge';
				badge.textContent = t.trim();
				techDiv.appendChild(badge);
			});
			document.getElementById('modal-link').href = card.dataset.url;
			siteModal.classList.remove('hidden');
			siteModal.classList.add('flex');
		});
	});

	function closeModal() {
		siteModal.classList.add('hidden');
		siteModal.classList.remove('flex');
	}

	modalClose.addEventListener('click', closeModal);
	modalOverlay.addEventListener('click', closeModal);
	document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

	// contact form submission
	$('#contact-form').on('submit', function (e) {
		e.preventDefault();
		$.post('/api/send-mail', {
			name: $('#name').val(),
			mail: $('#mail').val(),
			message: $('#message').val(),
		})
			.done(function () {
				$('#result-message').text('メール送信を完了しました');
			})
			.fail(function () {
				$('#result-message').text('メール送信に失敗しました');
			});
	});
}