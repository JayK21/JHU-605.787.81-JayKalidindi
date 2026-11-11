(function () {
'use strict';

angular.module('NarrowItDownApp', [])
.controller('NarrowItDownController', NarrowItDownController)
.service('MenuSearchService', MenuSearchService)
.constant('MenuItemsUrl', "https://coursera-jhu-default-rtdb.firebaseio.com/menu_items.json")
.directive('foundItems', FoundItemsDirective);


function FoundItemsDirective() {
  var ddo = {
    restrict: 'E',
    templateUrl: 'foundItems.html',
    scope: {
      found: '<foundItems',
      onRemove: '&'
    },
    controller: FoundItemsDirectiveController,
    controllerAs: 'list',
    bindToController: true
  };

  return ddo;
}


function FoundItemsDirectiveController() {
}


NarrowItDownController.$inject = ['MenuSearchService'];
function NarrowItDownController(MenuSearchService) {
  var ctrl = this;

  ctrl.searchTerm = "";

  ctrl.narrowItDown = function () {
    if (ctrl.searchTerm.trim() === "") {
      ctrl.found = [];
      return;
    }

    MenuSearchService.getMatchedMenuItems(ctrl.searchTerm)
    .then(function (foundItems) {
      ctrl.found = foundItems;
    })
    .catch(function (error) {
      console.log("Error retrieving menu items: ", error);
      ctrl.found = [];
    });
  };

  ctrl.removeItem = function (itemIndex) {
    ctrl.found.splice(itemIndex, 1);
  };
}


MenuSearchService.$inject = ['$http', 'MenuItemsUrl'];
function MenuSearchService($http, MenuItemsUrl) {
  var service = this;

  service.getMatchedMenuItems = function (searchTerm) {
    return $http({
      method: "GET",
      url: MenuItemsUrl
    }).then(function (result) {
      var foundItems = [];
      var term = searchTerm.toLowerCase();

      for (var categoryKey in result.data) {
        var menuItems = result.data[categoryKey].menu_items;

        for (var i = 0; i < menuItems.length; i++) {
          var description = menuItems[i].description;
          if (description.toLowerCase().indexOf(term) !== -1) {
            foundItems.push(menuItems[i]);
          }
        }
      }

      return foundItems;
    });
  };
}

})();
