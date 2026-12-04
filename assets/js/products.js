(function () {
  'use strict';

  var script = document.currentScript;
  var root = script && script.src ? script.src.replace(/assets\/js\/products\.js(?:\?.*)?$/, '') : '';

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function initMenu() {
    var nav = document.querySelector('.nav');
    var button = document.getElementById('menuToggle');
    if (!nav || !button) return;
    button.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('.nav-links a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        button.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function renderCategories(categories) {
    var mount = document.querySelector('[data-categories]');
    if (!mount) return;
    mount.textContent = '';
    categories.forEach(function (category) {
      var card = el('article', 'category-card');
      card.appendChild(el('span', 'label', String(category.count || 0).padStart(2, '0') + ' PRODUCTS'));
      card.appendChild(el('h3', null, category.label));
      card.appendChild(el('p', null, category.description));
      mount.appendChild(card);
    });
  }

  function renderProjects(projects) {
    var mount = document.querySelector('[data-projects]');
    if (!mount) return;
    mount.textContent = '';
    projects.forEach(function (project) {
      var link = el('a', 'project-card');
      link.href = project.url;

      var media = el('div', 'project-card-media');
      var image = el('img');
      image.src = project.image;
      image.alt = 'Illustrative visual for ' + project.name;
      image.loading = 'lazy';
      image.decoding = 'async';
      media.appendChild(image);
      media.appendChild(el('span', 'label', project.category));

      var body = el('div', 'project-card-body');
      body.appendChild(el('span', 'status', project.status));
      body.appendChild(el('h3', null, project.name));
      body.appendChild(el('p', null, project.summary));
      var tags = el('div', 'tags');
      project.technologies.forEach(function (technology) {
        tags.appendChild(el('span', null, technology));
      });
      body.appendChild(tags);
      body.appendChild(el('span', 'text-link', 'OPEN PROJECT →'));

      link.appendChild(media);
      link.appendChild(body);
      mount.appendChild(link);
    });
  }

  function renderCatalog(products) {
    var mount = document.querySelector('[data-catalog]');
    if (!mount) return;
    mount.textContent = '';
    if (!products.length) {
      var empty = el('div', 'empty-catalog');
      empty.appendChild(el('div', 'empty-number', '00'));
      var copy = el('div');
      copy.appendChild(el('h3', null, 'No independent products are published yet.'));
      copy.appendChild(el('p', null, 'The catalog stays empty until a product has a verified public description, an honest status and a release record. The four principal projects below are separate portfolio work, not released products.'));
      empty.appendChild(copy);
      var link = el('a', 'button', 'VIEW PRODUCT TEMPLATE');
      link.href = 'template.html';
      empty.appendChild(link);
      mount.appendChild(empty);
      return;
    }
    var grid = el('div', 'project-grid');
    products.forEach(function (product) {
      var card = el('article', 'project-card');
      var body = el('div', 'project-card-body');
      body.appendChild(el('span', 'status', product.status || 'Concept'));
      body.appendChild(el('h3', null, product.name || 'Untitled product'));
      body.appendChild(el('p', null, product.summary || 'No verified summary yet.'));
      card.appendChild(body);
      grid.appendChild(card);
    });
    mount.appendChild(grid);
  }

  function boot() {
    initMenu();

    fetch(root + 'data/products.json')
      .then(function (response) {
        if (!response.ok) throw new Error('Products unavailable');
        return response.json();
      })
      .then(function (data) {
        var products = data && Array.isArray(data.products) ? data.products : [];
        renderCatalog(products);
        var counter = document.querySelector('[data-product-count]');
        if (counter) counter.textContent = String(products.length).padStart(2, '0');
      })
      .catch(function () {
        var mount = document.querySelector('[data-catalog]');
        if (mount) mount.textContent = 'Product data could not be loaded.';
      });

    fetch(root + 'data/categories.json')
      .then(function (response) {
        if (!response.ok) throw new Error('Categories unavailable');
        return response.json();
      })
      .then(function (data) {
        renderCategories(data && Array.isArray(data.categories) ? data.categories : []);
      })
      .catch(function () {});

    fetch(root + 'data/projects.json')
      .then(function (response) {
        if (!response.ok) throw new Error('Projects unavailable');
        return response.json();
      })
      .then(function (data) {
        renderProjects(data && Array.isArray(data.projects) ? data.projects : []);
      })
      .catch(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
