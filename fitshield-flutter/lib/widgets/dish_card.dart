import 'package:flutter/material.dart';

import '../models/dish_models.dart';
import '../theme/app_theme.dart';
import '../utils/review_progress.dart';
import 'edit_dish_bottom_sheet.dart';

/// One dish row — reviewed state lives on [ReviewProgress], not local flags.
class DishCard extends StatefulWidget {
  const DishCard({
    super.key,
    required this.dish,
    required this.reviewProgress,
    required this.onDishUpdated,
  });

  final Dish dish;
  final ReviewProgress reviewProgress;
  final ValueChanged<Dish> onDishUpdated;

  @override
  State<DishCard> createState() => DishCardState();
}

class DishCardState extends State<DishCard>
    with AutomaticKeepAliveClientMixin {
  @override
  bool get wantKeepAlive => true;

  Future<void> _onTap() async {
    widget.reviewProgress.markReviewed(widget.dish.dishId);

    await EditDishBottomSheet.show(
      context,
      dish: widget.dish,
      onSaved: widget.onDishUpdated,
    );
  }

  @override
  Widget build(BuildContext context) {
    super.build(context);

    return ListenableBuilder(
      listenable: widget.reviewProgress,
      builder: (context, _) {
        final d = widget.dish;
        final reviewed =
            widget.reviewProgress.isReviewed(widget.dish.dishId);
        final showModified = d.editedByOwner;

        return Opacity(
          opacity: reviewed ? 1.0 : 0.55,
          child: Card(
            margin: const EdgeInsets.only(bottom: 10),
            child: InkWell(
              onTap: _onTap,
              borderRadius: BorderRadius.circular(12),
              child: Padding(
                padding: const EdgeInsets.all(14),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Icon(
                          reviewed
                              ? Icons.check_circle
                              : Icons.circle_outlined,
                          color: reviewed
                              ? AppColors.accent
                              : AppColors.muted,
                          size: 22,
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: Text(
                            d.name,
                            style: const TextStyle(
                              fontSize: 16,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                        ),
                        if (showModified)
                          Container(
                            padding: const EdgeInsets.symmetric(
                              horizontal: 8,
                              vertical: 2,
                            ),
                            decoration: BoxDecoration(
                              color: const Color(0xFFDBEAFE),
                              borderRadius: BorderRadius.circular(4),
                            ),
                            child: const Text(
                              'Modified',
                              style: TextStyle(
                                fontSize: 10,
                                fontWeight: FontWeight.w700,
                                color: Color(0xFF1E40AF),
                              ),
                            ),
                          ),
                      ],
                    ),
                    const SizedBox(height: 8),
                    Text(
                      'Ingredients: ${d.ingredients.join(', ')}',
                      style:
                          const TextStyle(fontSize: 13, color: AppColors.muted),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      '₹${d.price} · Qty ${d.qty}',
                      style: const TextStyle(fontSize: 14),
                    ),
                    if (d.tags.isNotEmpty) ...[
                      const SizedBox(height: 8),
                      Wrap(
                        spacing: 6,
                        runSpacing: 4,
                        children: d.tags
                            .map(
                              (t) => Chip(
                                label: Text(
                                  t,
                                  style: const TextStyle(fontSize: 11),
                                ),
                                visualDensity: VisualDensity.compact,
                                padding: EdgeInsets.zero,
                                materialTapTargetSize:
                                    MaterialTapTargetSize.shrinkWrap,
                              ),
                            )
                            .toList(),
                      ),
                    ],
                  ],
                ),
              ),
            ),
          ),
        );
      },
    );
  }
}
