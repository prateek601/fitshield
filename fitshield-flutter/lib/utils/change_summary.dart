import '../models/dish_models.dart';

/// Counts dishes changed vs original snapshot (for submit confirmation).
int countMenuChanges(List<Dish> original, List<Dish> current) {
  final originalMap = {for (final d in original) d.dishId: d};
  var changes = 0;

  for (final dish in current) {
    final orig = originalMap[dish.dishId];
    if (orig == null) {
      changes++;
      continue;
    }
    if (_dishChanged(orig, dish)) changes++;
  }

  changes += original.where((o) => !current.any((c) => c.dishId == o.dishId)).length;
  return changes;
}

bool _dishChanged(Dish a, Dish b) {
  if (a.name != b.name) return true;
  if (a.price != b.price) return true;
  if (a.qty != b.qty) return true;
  if (a.description != b.description) return true;
  if (!_listEq(a.ingredients, b.ingredients)) return true;
  if (!_listEq(a.tags, b.tags)) return true;
  return false;
}

bool _listEq(List<String> a, List<String> b) {
  if (a.length != b.length) return false;
  for (var i = 0; i < a.length; i++) {
    if (a[i] != b[i]) return false;
  }
  return true;
}
