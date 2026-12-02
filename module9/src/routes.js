(function () {
'use strict';

angular.module('MenuApp')
.config(RoutesConfig);

RoutesConfig.$inject = ['$stateProvider', '$urlRouterProvider'];
function RoutesConfig($stateProvider, $urlRouterProvider) {

  $urlRouterProvider.otherwise('/');
  $stateProvider

  // Home page
  .state('home', {
    url: '/',
    templateUrl: 'src/templates/home.template.html'
  })

  // Categories list page
  .state('categories', {
    url: '/categories',
    templateUrl: 'src/templates/main-categories.template.html',
    controller: 'CategoriesController as categoryList',
    resolve: {
      categories: ['MenuDataService', function (MenuDataService) {
        return MenuDataService.getAllCategories();
      }]
    }
  })

  // Items list page for category
  .state('items', {
    url: '/items/{categoryShortName}',
    templateUrl: 'src/templates/main-items.template.html',
    controller: 'ItemsController as menuItemList',
    resolve: {
      categoryMenuData: ['$stateParams', 'MenuDataService',
                 function ($stateParams, MenuDataService) {
                   return MenuDataService.getItemsForCategory($stateParams.categoryShortName);
                 }]
    }
  });
}

})();
