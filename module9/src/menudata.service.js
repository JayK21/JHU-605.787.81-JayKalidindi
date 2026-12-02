(function () {
'use strict';

angular.module('data')
.service('MenuDataService', MenuDataService);


MenuDataService.$inject = ['$http', 'ApiBasePath'];
function MenuDataService($http, ApiBasePath) {
  var menuDataService = this;

  menuDataService.getAllCategories = function () {
    return $http({
      method: "GET",
      url: (ApiBasePath + "/categories.json")
    }).then(function (categoriesResponse) {
      return categoriesResponse.data;
    });
  };

  menuDataService.getItemsForCategory = function (categoryShortName) {
    return $http({
      method: "GET",
      url: (ApiBasePath + "/menu_items/" + categoryShortName + ".json")
    }).then(function (menuItemsResponse) {
      return menuItemsResponse.data;
    });
  };
}

})();
