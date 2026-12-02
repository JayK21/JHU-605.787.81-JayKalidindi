(function () {
'use strict';

angular.module('MenuApp')
.controller('ItemsController', ItemsController);

ItemsController.$inject = ['categoryMenuData'];
function ItemsController(categoryMenuData) {
  var menuItemList = this;
  menuItemList.category = categoryMenuData.category;
  menuItemList.menuItems = categoryMenuData.menu_items;
}

})();
