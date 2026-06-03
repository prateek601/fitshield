import '../models/dish_models.dart';

bool dishFieldsChanged(Dish before, Map<String, dynamic> updates) {
  final name = updates['name'] as String? ?? before.name;
  final ingredients = updates['ingredients'] != null
      ? List<String>.from(updates['ingredients'] as List)
      : before.ingredients;
  final price = updates['price'] as int? ?? before.price;
  final qty = updates['qty'] as int? ?? before.qty;
  final description = updates['description'] as String? ?? before.description;

  if (name.trim() != before.name) return true;
  if (price != before.price) return true;
  if (qty != before.qty) return true;
  if (description.trim() != before.description) return true;
  if (!_listEq(ingredients, before.ingredients)) return true;
  return false;
}

bool _listEq(List<String> a, List<String> b) {
  if (a.length != b.length) return false;
  for (var i = 0; i < a.length; i++) {
    if (a[i] != b[i]) return false;
  }
  return true;
}
