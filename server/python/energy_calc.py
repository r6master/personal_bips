import numpy as np
from math import sqrt
from collections import Counter
from conversion_functions import *


def r_for_energy_calc(r, dlist):
    # below is to check how many points are in the pt_list (not necessary for solution)
    for i in dlist:
        i['pt_list'] = []
        for j in dlist:
            if i != j and pt_dist(j, i) <= r:
                i['pt_list'].append(j['id'])
    len_of_pt_list = []
    for i in dlist:
        len_of_pt_list.append(len(i['pt_list']))
    r_result = ''.join([str(elem) + ',' for elem in Counter(len_of_pt_list).most_common()])
    r_result = str(int(r)) + ';' + r_result
    r_result = r_result[:len(r_result) - 1]
    return r_result


def set_r(dlist, radius):
    # find list of points within r from this point and maximum number of points
    # r is the radius within which LEDs are to be considered for energy calculation
    if radius == 0:
        x_coords = []
        y_coords = []
        for dict in dlist:
            x_coords.append(dict['xy_coord'][0])
            y_coords.append(dict['xy_coord'][1])
        r = 1.6 * sqrt((2/3.14) * (max(x_coords) - min(x_coords)) * (max(y_coords) - min(y_coords)) / len(dlist))
        #_print(f"XY widths: ({round((max(x_coords) - min(x_coords)), 2)}, {round((max(y_coords) - min(y_coords)), 2)})")
    else:
        r = radius
    return r_for_energy_calc(r, dlist)


def pt_dist(dict1, dict2):
    return sqrt((dict1['xy_coord'][0] - dict2['xy_coord'][0]) ** 2 + (dict1['xy_coord'][1] - dict2['xy_coord'][1]) ** 2)


def find_nearest_pt(dict1, dlist):
    nearest_pt_distance = 10000
    for dict2 in dlist:
        if dict2 != dict1:
            distance = pt_dist(dict1, dict2)
            if distance < nearest_pt_distance:
                nearest_pt_distance = distance
                pt2 = dict2['id']
    return pt2, nearest_pt_distance


def exchange_bin(dict1, dict2):
    if dict1 == {} or dict2 == {}:
        return
    else:
        temp_bin = dict1['alloc_bin']
        dict1['alloc_bin'] = dict2['alloc_bin']
        dict2['alloc_bin'] = temp_bin
        return


# define function to calculate total energy of a point
def t_energy_of_pt(dict1, dlist):
    dlist_for_pt_list = []
    for pt in dict1['pt_list']:
        dict_for_pt = id_to_dict(pt, dlist)
        if dict_for_pt['alloc_bin'] == dict1['alloc_bin']:
            dlist_for_pt_list.append(dict_for_pt)
    energy = 0
    for dict2 in dlist_for_pt_list:
        energy += 1 / ((np.square(dict1['xy_coord'][0] - dict2['xy_coord'][0])) + (np.square(dict1['xy_coord'][1] - dict2['xy_coord'][1])))
    return energy# / dict1['e_for_weight']


# This function calculates the total energy based on pt_list.
# This is used to check if system reached minimum energy
def t_energy_of_bin(this_bin, dlist):
    this_bin_dlist = get_bin_dlist(this_bin, dlist)
    total_energy_of_bin = 0
    for dict1 in this_bin_dlist:
        total_energy_of_bin += t_energy_of_pt(dict1, dlist)
    return total_energy_of_bin


def elist(elist, this_bin_dlist, dlist):
    #bin_weight = len(this_bin_dlist)
    for dict1 in this_bin_dlist:
        energy_of_this_pt = t_energy_of_pt(dict1, dlist)# / np.square(bin_weight)
        #elist.append([dict1['id'], energy_of_this_pt / dict1['e_for_weight']])
        elist.append([dict1['id'], energy_of_this_pt])
    elist.sort(key=lambda x: x[1], reverse=True)
    return


def pt_energy_for_this_bin(this_pt, this_bin, dlist):
    dlist_for_pt_list = []
    dict1 = id_to_dict(this_pt, dlist)
    #bin_weight = len(get_bin_dlist(this_bin, dlist))
    for pt in dict1['pt_list']:
        dict_for_pt = id_to_dict(pt, dlist)
        if dict_for_pt['alloc_bin'] == this_bin:
            dlist_for_pt_list.append(dict_for_pt)
    energy = 0
    for dict2 in dlist_for_pt_list:
        energy += 1 / ((np.square(dict1['xy_coord'][0] - dict2['xy_coord'][0])) + (
            np.square(dict1['xy_coord'][1] - dict2['xy_coord'][1])))# / np.square(bin_weight)
    return energy# / dict1['e_for_weight']


def total_bin_energy(elist):
    total_energy = 0
    for i in elist:
        total_energy += i[1]
    return total_energy