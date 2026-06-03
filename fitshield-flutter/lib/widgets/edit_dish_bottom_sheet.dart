import 'package:flutter/material.dart';

import '../api/mock_owner_menu_api.dart';
import '../models/dish_models.dart';
import '../theme/app_theme.dart';
import '../utils/dish_equals.dart';

class EditDishBottomSheet extends StatefulWidget {
  const EditDishBottomSheet({
    super.key,
    required this.dish,
    required this.onSaved,
  });

  final Dish dish;
  final ValueChanged<Dish> onSaved;

  static Future<void> show(
    BuildContext context, {
    required Dish dish,
    required ValueChanged<Dish> onSaved,
  }) {
    return showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: AppColors.surface,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(16)),
      ),
      builder: (ctx) => Padding(
        padding: EdgeInsets.only(bottom: MediaQuery.of(ctx).viewInsets.bottom),
        child: EditDishBottomSheet(dish: dish, onSaved: onSaved),
      ),
    );
  }

  @override
  State<EditDishBottomSheet> createState() => _EditDishBottomSheetState();
}

class _EditDishBottomSheetState extends State<EditDishBottomSheet> {
  late final TextEditingController _name;
  late final TextEditingController _ingredients;
  late final TextEditingController _price;
  late final TextEditingController _qty;
  late final TextEditingController _description;
  bool _saving = false;

  @override
  void initState() {
    super.initState();
    final d = widget.dish;
    _name = TextEditingController(text: d.name);
    _ingredients = TextEditingController(text: d.ingredients.join(', '));
    _price = TextEditingController(text: '${d.price}');
    _qty = TextEditingController(text: '${d.qty}');
    _description = TextEditingController(text: d.description);
  }

  @override
  void dispose() {
    _name.dispose();
    _ingredients.dispose();
    _price.dispose();
    _qty.dispose();
    _description.dispose();
    super.dispose();
  }

  Future<void> _save() async {
    final updates = {
      'name': _name.text.trim(),
      'ingredients': _ingredients.text
          .split(',')
          .map((s) => s.trim())
          .where((s) => s.isNotEmpty)
          .toList(),
      'price': int.tryParse(_price.text) ?? widget.dish.price,
      'qty': int.tryParse(_qty.text) ?? widget.dish.qty,
      'description': _description.text.trim(),
      'tags': widget.dish.tags,
    };

    if (!dishFieldsChanged(widget.dish, updates)) {
      if (!mounted) return;
      Navigator.of(context).pop();
      return;
    }

    setState(() => _saving = true);
    try {
      final updated = await MockOwnerMenuApi.patchDish(
        widget.dish.dishId,
        updates,
      );
      if (!mounted) return;
      widget.onSaved(updated);
      Navigator.of(context).pop();
    } catch (_) {
      if (!mounted) return;
      setState(() => _saving = false);
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Failed to save. Try again.')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: Padding(
        padding: const EdgeInsets.fromLTRB(20, 16, 20, 20),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Center(
              child: Container(
                width: 40,
                height: 4,
                decoration: BoxDecoration(
                  color: AppColors.border,
                  borderRadius: BorderRadius.circular(2),
                ),
              ),
            ),
            const SizedBox(height: 16),
            Text(
              'Edit ${widget.dish.name}',
              style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w600),
            ),
            const SizedBox(height: 16),
            TextField(
              controller: _name,
              decoration: const InputDecoration(labelText: 'Name'),
              enabled: !_saving,
            ),
            TextField(
              controller: _ingredients,
              decoration: const InputDecoration(
                labelText: 'Ingredients (comma-separated)',
              ),
              enabled: !_saving,
            ),
            Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _price,
                    keyboardType: TextInputType.number,
                    decoration: const InputDecoration(labelText: 'Price (₹)'),
                    enabled: !_saving,
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: TextField(
                    controller: _qty,
                    keyboardType: TextInputType.number,
                    decoration: const InputDecoration(labelText: 'Qty'),
                    enabled: !_saving,
                  ),
                ),
              ],
            ),
            TextField(
              controller: _description,
              decoration: const InputDecoration(labelText: 'Description'),
              maxLines: 2,
              enabled: !_saving,
            ),
            const SizedBox(height: 8),
            Text(
              'Nutrition: ${widget.dish.nutrition.calories} cal (FitShield-managed)',
              style: const TextStyle(fontSize: 12, color: AppColors.muted),
            ),
            const SizedBox(height: 20),
            FilledButton(
              onPressed: _saving ? null : _save,
              style: FilledButton.styleFrom(
                backgroundColor: AppColors.accent,
                padding: const EdgeInsets.symmetric(vertical: 14),
              ),
              child: _saving
                  ? const SizedBox(
                      height: 22,
                      width: 22,
                      child: CircularProgressIndicator(
                        strokeWidth: 2,
                        color: Colors.white,
                      ),
                    )
                  : const Text(
                      'Save',
                      style: TextStyle(fontWeight: FontWeight.w600),
                    ),
            ),
          ],
        ),
      ),
    );
  }
}
