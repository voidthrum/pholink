// Old links of PhoLink point here. The part after # (a pairing link's secret)
// goes with the visitor to the new page, and to nowhere else.
location.replace('/remoteline/' + location.search + location.hash);
