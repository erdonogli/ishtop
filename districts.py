import re


# Tashkent city administration: https://tashkent.uz/uz/city/districts
DISTRICTS = {
    'bektemir': ('Bektemir', 'Бектемирский', 'Bektemir'),
    'chilonzor': ('Chilonzor', 'Чиланзарский', 'Chilanzar'),
    'mirobod': ('Mirobod', 'Мирабадский', 'Mirabad'),
    'mirzo-ulugbek': ('Mirzo Ulug‘bek', 'Мирзо-Улугбекский', 'Mirzo Ulugbek'),
    'olmazor': ('Olmazor', 'Алмазарский', 'Almazar'),
    'sergeli': ('Sergeli', 'Сергелийский', 'Sergeli'),
    'shayxontohur': ('Shayxontohur', 'Шайхантахурский', 'Shaykhantakhur'),
    'uchtepa': ('Uchtepa', 'Учтепинский', 'Uchtepa'),
    'yakkasaroy': ('Yakkasaroy', 'Яккасарайский', 'Yakkasaray'),
    'yangihayot': ('Yangihayot', 'Янгихаётский', 'Yangihayot'),
    'yashnobod': ('Yashnobod', 'Яшнабадский', 'Yashnabad'),
    'yunusobod': ('Yunusobod', 'Юнусабадский', 'Yunusabad'),
}
LANGUAGES = ('uz', 'ru', 'en')


def district_key(value):
    value = re.sub(r'\s+(tumani|tuman|район|district)$', '', value.strip().casefold())
    return re.sub(r'[\W_]+', '', value.replace('ё', 'е'))


DISTRICT_ALIASES = {
    district_key(name): district_id
    for district_id, labels in DISTRICTS.items()
    for name in (district_id, *labels)
}


def district_id(value):
    return DISTRICT_ALIASES.get(district_key(value)) if isinstance(value, str) else None


def district_name(value, language):
    labels = DISTRICTS.get(district_id(value))
    return labels[LANGUAGES.index(language)] if labels else value
